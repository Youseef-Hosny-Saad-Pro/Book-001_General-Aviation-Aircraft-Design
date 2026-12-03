import { Suspense, useState } from 'react';
import { AircraftStage } from '../scene/AircraftScene.tsx';
import { useSimulation, type CameraPreset, type ComponentFocus } from '../core/SimulationState.ts';
import { fmt, fmtInt } from '../systems/chapterTypes.ts';

const VIEWS: Array<{ id: CameraPreset; label: string }> = [
  { id: 'perspective', label: 'منظور' },
  { id: 'front', label: 'أمامي' },
  { id: 'side', label: 'جانبي' },
  { id: 'top', label: 'علوي' },
  { id: 'rear', label: 'خلفي' },
];

const COMPONENTS: Array<{ id: ComponentFocus; label: string }> = [
  { id: 'wing', label: 'الجناح' },
  { id: 'fuselage', label: 'الجسم' },
  { id: 'hTail', label: 'الذيل الأفقي' },
  { id: 'vTail', label: 'الذيل الرأسي' },
  { id: 'gear', label: 'العجلات' },
  { id: 'prop', label: 'المروحة' },
];

const OVERLAY_LABELS: Array<{
  key: 'forceVectors' | 'liftRibbon' | 'cgNp' | 'vlmPanels' | 'axes';
  label: string;
}> = [
  { key: 'forceVectors', label: 'القوى' },
  { key: 'liftRibbon', label: 'شريط الرفع' },
  { key: 'cgNp', label: 'CG / NP' },
  { key: 'vlmPanels', label: 'ألواح VLM' },
  { key: 'axes', label: 'المحاور' },
];

function supportsWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export function AircraftViewer() {
  const output = useSimulation((s) => s.output);
  const flight = useSimulation((s) => s.flight);
  const overlays = useSimulation((s) => s.scene.overlays);
  const setScene = useSimulation((s) => s.setScene);
  const setCameraPreset = useSimulation((s) => s.setCameraPreset);
  const focus = useSimulation((s) => s.scene.focus);
  const cameraPreset = useSimulation((s) => s.scene.cameraPreset);
  const [webgl] = useState(supportsWebGL);
  const [showComponents, setShowComponents] = useState(false);

  const stall = output.is_stalled;
  const unstable = output.is_unstable;

  return (
    <div className="stage">
      <div className="stage-frame">
        <div className="stage-canvas">
          {webgl ? (
            <Suspense fallback={<div className="stage-fallback">جارٍ تجهيز الحظيرة والمحرك الهندسي…</div>}>
              <AircraftStage />
            </Suspense>
          ) : (
            <div className="stage-fallback">
              <b>المتصفح لا يوفّر WebGL.</b>
              <span>المعادلات والمختبرات تعمل، لكن العرض ثلاثي الأبعاد معطّل على هذا الجهاز.</span>
            </div>
          )}
        </div>

        <div className="stage-top">
          <div className="stage-title">
            <span className="stage-dot" />
            <div>
              <b>Cessna 172S · محرك PlaneMod Pro</b>
              <span>حظيرة تصميم حيّة · حل VLM في الزمن الحقيقي</span>
            </div>
          </div>
        </div>

        <div className="stage-status">
          <span className={`status-pill ${stall ? 'bad' : 'ok'}`}>{stall ? 'منطقة انهيار' : 'سريان متصل'}</span>
          <span className={`status-pill ${unstable ? 'bad' : 'ok'}`}>{unstable ? 'استقرار سالب' : 'استقرار موجب'}</span>
          <span className="status-pill neutral">ρ {fmt(output.atmosphere.rho, 3)} kg/m³</span>
          <span className="status-pill neutral">q {fmt(output.q_pa / 1000, 2)} kPa</span>
        </div>

        <div className="stage-kpis">
          <div className="kpi">
            <span>C_L</span>
            <b>{fmt(output.cl, 3)}</b>
          </div>
          <div className="kpi">
            <span>C_D</span>
            <b>{fmt(output.cd_total, 4)}</b>
          </div>
          <div className="kpi">
            <span>L/D</span>
            <b>{fmt(output.ld_ratio, 2)}</b>
          </div>
          <div className={`kpi ${stall ? 'kpi-danger' : ''}`}>
            <span>α</span>
            <b>{fmt(flight.alpha_deg, 1)}°</b>
          </div>
        </div>
      </div>

      <div className="stage-toolbar">
        <div className="tool-group" aria-label="زوايا الكاميرا">
          {VIEWS.map((v) => (
            <button
              type="button"
              key={v.id}
              onClick={() => setCameraPreset(v.id)}
              className={cameraPreset === v.id ? 'active' : ''}
            >
              {v.label}
            </button>
          ))}
          <button type="button" onClick={() => setCameraPreset('perspective')} title="إعادة ضبط الكاميرا">
            ↺
          </button>
        </div>
        <div className="tool-group toggles" aria-label="طبقات العرض">
          {OVERLAY_LABELS.map((o) => (
            <button
              type="button"
              key={o.key}
              className={overlays[o.key] ? 'active' : ''}
              onClick={() => setScene({ overlays: { [o.key]: !overlays[o.key] } })}
            >
              {o.label}
            </button>
          ))}
          <button type="button" className={showComponents ? 'active' : ''} onClick={() => setShowComponents((s) => !s)}>
            الأجزاء
          </button>
        </div>
      </div>

      {showComponents && (
        <div className="component-chips">
          {COMPONENTS.map((c) => (
            <button
              type="button"
              key={c.id}
              className={focus === c.id ? 'active' : ''}
              onClick={() => setScene({ focus: focus === c.id ? 'none' : c.id })}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      <div className="stage-foot">
        <span>اسحب للدوران · عجلة للتقريب · زر الفأرة للتحريك</span>
        <span className="mono" dir="ltr">
          W {fmtInt(output.weights.weight_n)} N · L {fmtInt(output.lift_n)} N · D {fmtInt(output.drag_n)} N
        </span>
      </div>
    </div>
  );
}

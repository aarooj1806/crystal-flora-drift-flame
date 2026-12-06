import { screenIndexLabel, ROLE_LABEL, type ScreenDefinition } from "../content/screens";
import { ScreenWireframe } from "./Wireframe";
import { Button, Card, PageHeader } from "./ui";

export function ScreenView({ screen }: { screen: ScreenDefinition }) {
  return (
    <article className="stack">
      <PageHeader
        kicker={`${ROLE_LABEL[screen.role]} · ${screenIndexLabel(screen)}`}
        title={screen.title}
        description={screen.purpose}
      />
      <div className="alert">
        <strong>Phase 1 placeholder</strong>
        <p>
          This route is part of the application skeleton. The controls in the layout are inactive.
          No order, match, payment, OTP, or reward is processed.
        </p>
      </div>
      <ScreenWireframe screen={screen} />
      <details className="card spec">
        <summary>Specification for this view</summary>
        <div className="split">
          <Card title="Required information">
            <ul className="spec-list">
              {screen.fields.map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>
          </Card>
          <div>
            <Card title="Specified actions">
              <div className="action-row">
                {screen.actions.map((action) => (
                  <Button key={action} variant="secondary" disabled>
                    {action}
                  </Button>
                ))}
              </div>
              <p className="fine">Inactive until a later phase implements this workflow.</p>
            </Card>
            <Card title="Planned scope">
              <p>{screen.scope}</p>
              {screen.constraint ? <p className="fine">{screen.constraint}</p> : null}
            </Card>
          </div>
        </div>
      </details>
    </article>
  );
}

import { ImageSection } from "@/components/layout/image-section";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { DescriptionList } from "@/components/ui/description-list";
import { ResourceLinks } from "@/components/ui/resource-links";

import { contactEmails, externalRoutes } from "@/config/routes";

import { mailto } from "@/lib/mailto";

export function DesktopApps() {
  return (
    <Section id="apps">
      <SectionHeading emphasis="desktop.">On the</SectionHeading>
      <ImageSection
        src="/images/screenshots/bliss-os-15-launcher.webp"
        width={600}
        height={309}
        alt="Android app drawer and open app in Bliss OS 15"
        caption="Bliss OS 15 · Launcher and taskbar"
      >
        <DescriptionList>
          <div id="windows">
            <dt>Boringdroid</dt>
            <dd>
              AOSP patches add resizable windows and a taskbar.
              <ResourceLinks
                items={[
                  { label: "Project", href: externalRoutes.boringDroid },
                  { label: "GitHub", href: externalRoutes.boringDroidRepository },
                ]}
              />
            </dd>
          </div>
          <div id="dock">
            <dt>Smart Dock</dt>
            <dd>
              Axel’s Java/Kotlin launcher supports shortcuts, multiple windows and tablet layouts.
              Build it without AOSP.
              <ResourceLinks
                items={[
                  { label: "GitHub", href: externalRoutes.dockRepository },
                  { label: "F-Droid", href: externalRoutes.smartDock },
                ]}
              />
            </dd>
          </div>
          <div id="input">
            <dt>XTMapper</dt>
            <dd>
              Map keys and mouse actions to touch gestures with per-game profiles and a visual
              editor.
              <ResourceLinks
                items={[
                  { label: "Guide", href: externalRoutes.mapperDocs },
                  { label: "GitHub", href: externalRoutes.mapperRepository },
                ]}
              />
            </dd>
          </div>
        </DescriptionList>
      </ImageSection>
      <div
        className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-9"
        id="propose-app"
      >
        <div>
          <h3>Building an app?</h3>
          <p>
            Share a description and repository. We review licensing, maintenance and desktop fit.
          </p>
        </div>
        <ResourceLinks
          items={[
            { label: "Matrix", href: externalRoutes.matrix },
            { label: "Telegram", href: externalRoutes.telegram },
            {
              label: "Email",
              href: mailto(contactEmails.general, "App or component proposal"),
            },
          ]}
        />
      </div>
    </Section>
  );
}

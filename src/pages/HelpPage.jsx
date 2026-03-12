function HelpPage() {
  return (
    <div className="space-y-4">
      <section className="endo-card">
        <h2 className="text-lg font-semibold text-endo-dark mb-1">
          Local help in Kenya
        </h2>
        <p className="text-sm text-slate-600 mb-2">
          These organisations and suggestions are a starting point. If you can, speak to a trusted health worker or gynaecologist about what you are experiencing.
        </p>
      </section>

      <section className="space-y-3">
        <a
          href="https://www.endosisterseastafrica.org"
          target="_blank"
          rel="noreferrer"
          className="endo-card block hover:bg-endo-light/5 transition"
        >
          <h3 className="text-sm font-semibold text-endo-dark mb-1">
            Endo Sisters East Africa Foundation
          </h3>
          <p className="text-xs text-slate-600 mb-1">
            Website: www.endosisterseastafrica.org
          </p>
          <p className="text-xs text-slate-600">Email: info@endosisterseastafrica.org</p>
          <p className="text-xs text-slate-600">Phone: 0204938254</p>
        </a>

        <a
          href="https://www.endofoundke.org"
          target="_blank"
          rel="noreferrer"
          className="endo-card block hover:bg-endo-light/5 transition"
        >
          <h3 className="text-sm font-semibold text-endo-dark mb-1">
            Endometriosis Foundation of Kenya
          </h3>
          <p className="text-xs text-slate-600 mb-1">
            Website: www.endofoundke.org
          </p>
          <p className="text-xs text-slate-600">Facebook: @Endometriosiskenya</p>
        </a>

        <div className="endo-card">
          <h3 className="text-sm font-semibold text-endo-dark mb-1">
            Healing Mama Africa (upcoming)
          </h3>
          <p className="text-xs text-slate-600">
            March 2026 bootcamp in Kerugoya focused on awareness, screening, and surgery support
            for women living with endometriosis and other gynaecological conditions.
          </p>
        </div>

        <div className="endo-card">
          <h3 className="text-sm font-semibold text-endo-dark mb-1">
            Public hospitals & community health workers
          </h3>
          <p className="text-xs text-slate-600 mb-1">
            Ask for the gynaecology clinic at your nearest county or referral hospital. You can also
            talk to a community health worker about severe period pain or pelvic pain.
          </p>
          <p className="text-xs text-slate-600">
            If it feels safe, bring a trusted friend or family member to support you.
          </p>
        </div>
      </section>
    </div>
  );
}

export default HelpPage;


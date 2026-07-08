import logoBox from '../assets/logo-box.png'

function Footer() {
  return (
    <footer className="bg-brand-primary text-white/80 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-white/15">
          <div className="flex items-center gap-4">
            <img
              src={logoBox}
              alt="CCLPI Logo"
              className="h-12 w-12 object-contain"
            />
            <div>
              <p className="font-heading text-white text-lg font-bold">
                Cosmopolitan CLIMBS Life Plan Inc.
              </p>
              <p className="text-sm text-white/60 mt-1">
                4/F CLIMBS Bldg., Tiano-Pacana Sts, Cagayan de Oro City, Mis. Or, 9000
              </p>
            </div>
          </div>

          <div className="text-sm space-y-1">
            <p>📞 (088) 880-1574</p>
            <p>✉️ cclpi.preneed@cclpi.com.ph</p>
          </div>
        </div>

        <p className="text-xs text-white/50 mt-6 leading-relaxed max-w-3xl">
          By submitting your information on this page, you agree to be contacted by a CCLPI-authorized
          agent regarding the Angelica Life Plan. Your personal data is processed in accordance with the
          Data Privacy Act of 2012 (RA 10173) and will not be shared with third parties without your consent.
        </p>
      </div>
    </footer>
  )
}

export default Footer
import Img from './Img'
import SectionTitle from './SectionTitle'
import WhatsAppButton from './WhatsAppButton'
import EnquiryForm from './EnquiryForm'
import { useLanguage } from '../hooks/useLanguage'

export default function EnquirySection() {
  const { t } = useLanguage()
  return (
    <section id="enquiry" className="band relative isolate bg-night">
      <div className="absolute inset-0 -z-10 opacity-30"><Img name="meals" alt="" /></div>
      <div className="shell grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <SectionTitle title={t.form.title} lead={t.form.lead} light />
          <WhatsAppButton className="btn btn-ghost" />
        </div>
        <EnquiryForm />
      </div>
    </section>
  )
}

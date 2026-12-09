'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, Handshake, Check } from 'lucide-react'
import { Field, TextInput, PhoneInput, Select, RadioCards } from './fields'
import { FormSuccess } from './form-success'
import { CtaButton, CtaLink } from '@/components/ui/cta'
import { COUNTRIES } from '@/lib/event-data'

const STATES_AND_CITIES: Record<string, string[]> = {
  'Andaman and Nicobar Islands': ['Port Blair', 'Diglipur', 'Mayabunder'],
  'Andhra Pradesh': ['Amaravati', 'Visakhapatnam', 'Vijayawada', 'Tirupati', 'Guntur', 'Nellore', 'Kurnool'],
  'Arunachal Pradesh': ['Itanagar', 'Tawang', 'Naharlagun', 'Pasighat'],
  Assam: ['Guwahati', 'Dibrugarh', 'Silchar', 'Jorhat', 'Tezpur'],
  Bihar: ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga'],
  Chandigarh: ['Chandigarh'],
  Chhattisgarh: ['Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Durg'],
  'Dadra and Nagar Haveli and Daman and Diu': ['Daman', 'Silvassa', 'Diu'],
  Delhi: ['New Delhi', 'Delhi'],
  Goa: ['Panaji', 'Margao', 'Vasco da Gama', 'Mapusa'],
  Gujarat: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar'],
  Haryana: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Hisar', 'Karnal'],
  'Himachal Pradesh': ['Shimla', 'Dharamshala', 'Mandi', 'Solan', 'Kullu'],
  'Jammu and Kashmir': ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla'],
  Jharkhand: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Hazaribagh'],
  Karnataka: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi', 'Belagavi', 'Kalaburagi'],
  Kerala: ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Kannur'],
  Ladakh: ['Leh', 'Kargil'],
  Lakshadweep: ['Kavaratti', 'Agatti', 'Minicoy'],
  'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar'],
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Chhatrapati Sambhajinagar', 'Kolhapur'],
  Manipur: ['Imphal', 'Thoubal', 'Churachandpur'],
  Meghalaya: ['Shillong', 'Tura', 'Nongpoh'],
  Mizoram: ['Aizawl', 'Lunglei', 'Champhai'],
  Nagaland: ['Kohima', 'Dimapur', 'Mokokchung'],
  Odisha: ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Sambalpur', 'Berhampur'],
  Puducherry: ['Puducherry', 'Karaikal', 'Yanam', 'Mahe'],
  Punjab: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali'],
  Rajasthan: ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner'],
  Sikkim: ['Gangtok', 'Namchi', 'Gyalshing'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tiruppur'],
  Telangana: ['Hyderabad', 'Warangal', 'Karimnagar', 'Nizamabad', 'Khammam'],
  Tripura: ['Agartala', 'Udaipur', 'Dharmanagar'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Prayagraj', 'Noida', 'Ghaziabad'],
  Uttarakhand: ['Dehradun', 'Haridwar', 'Rishikesh', 'Haldwani', 'Roorkee'],
  'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Siliguri', 'Asansol'],
}

const ORGANISATION_TYPES = ['Proprietorship', 'Partnership', 'Limited Liability Partnership (LLP)', 'Private Limited Company', 'Public Limited Company', 'One Person Company', 'Trust / Society', 'Other']
const GST_TYPES = ['Regular', 'Composition', 'Unregistered', 'Other']
const TITLES = ['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Prof.']
const EXPORT_TURNOVER_OPTIONS = ['Nil', 'Up to INR 10 lakh', 'INR 10 lakh - 50 lakh', 'INR 50 lakh - 1 crore', 'INR 1 crore - 5 crore', 'Above INR 5 crore']
const TURNOVER_OPTIONS = ['Up to INR 10 lakh', 'INR 10 lakh - 50 lakh', 'INR 50 lakh - 1 crore', 'INR 1 crore - 5 crore', 'INR 5 crore - 25 crore', 'Above INR 25 crore']
const PRODUCT_CATEGORIES = [
  { key: 'industrySupplies', label: 'Industry Supplies & Services', products: ['Industrial supplies', 'Business services', 'Packaging', 'Logistics', 'Safety equipment'] },
  { key: 'automobile', label: 'Automobile', products: ['Auto components', 'Commercial vehicles', 'Passenger vehicles', 'Two-wheelers', 'EV components'] },
  { key: 'electricals', label: 'Electricals', products: ['Electrical equipment', 'Cables and wires', 'Power systems', 'Lighting', 'Electronics'] },
  { key: 'oilGas', label: 'Oil & Gas', products: ['Oilfield equipment', 'Pipes and valves', 'Refinery equipment', 'Lubes and chemicals'] },
  { key: 'constructionMining', label: 'Construction and Mining', products: ['Construction machinery', 'Mining equipment', 'Building materials', 'Earthmoving equipment'] },
  { key: 'industrialMachinery', label: 'Industrial Machinery', products: ['Machine tools', 'Automation', 'Pumps and compressors', 'Process machinery'] },
] as const

type Contact = { title: string; name: string; designation: string; mobile: string; email: string }
type ProductProfile = { selected: boolean; products: string[]; hsCode: string; otherProducts: string[]; draft: string }

const EMPTY_CONTACT: Contact = { title: '', name: '', designation: '', mobile: '', email: '' }
const EMPTY_PRODUCT: ProductProfile = { selected: false, products: [], hsCode: '', otherProducts: [], draft: '' }

const INITIAL_FORM = {
  registeringAs: '',
  hasIEC: '',
  iecNumber: '',
  memberCode: '',
  organisationName: '',
  organisationType: '',
  address: '',
  country: 'India',
  state: '',
  city: '',
  zip: '',
  phoneStd: '',
  phoneNumber: '',
  website: '',
  companyEmail: '',
  pan: '',
  tan: '',
  cin: '',
  dinHolder: '',
  din: '',
  gstn: '',
  gstRegisteredType: '',
  category: '',
  gender: '',
  eventsParticipated: '0',
  participatedPreviously: 'No',
  unitType: '',
  organisationCategory: '',
  startup: '',
  udyamNumber: '',
  mdTitle: '',
  mdName: '',
  mdDesignation: '',
  mdMobile: '',
  mdEmail: '',
  manufacturingCompany: false,
  otherProductCategory: false,
  annualTurnover: '',
  annualExportTurnover: '',
  exportCountries: [] as string[],
}

function getRegion(state: string) {
  if (['Jammu and Kashmir', 'Ladakh', 'Himachal Pradesh', 'Punjab', 'Haryana', 'Delhi', 'Chandigarh', 'Uttarakhand', 'Uttar Pradesh'].includes(state)) return 'North India'
  if (['Rajasthan', 'Gujarat', 'Maharashtra', 'Goa', 'Dadra and Nagar Haveli and Daman and Diu'].includes(state)) return 'West India'
  if (['Bihar', 'Jharkhand', 'Odisha', 'West Bengal', 'Sikkim', 'Andaman and Nicobar Islands'].includes(state)) return 'East India'
  if (['Madhya Pradesh', 'Chhattisgarh'].includes(state)) return 'Central India'
  if (['Andhra Pradesh', 'Karnataka', 'Kerala', 'Tamil Nadu', 'Telangana', 'Puducherry', 'Lakshadweep'].includes(state)) return 'South India'
  if (['Arunachal Pradesh', 'Assam', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Tripura'].includes(state)) return 'North-East India'
  return ''
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

function fileToPayload(file: File | null) {
  if (!file) return Promise.resolve(null)
  return new Promise<{ name: string; type: string; content: string }>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        reject(new Error(`Unable to read ${file.name}.`))
        return
      }
      const content = reader.result.split(',')[1]
      if (!content) {
        reject(new Error(`Unable to read ${file.name}.`))
        return
      }
      resolve({ name: file.name, type: file.type, content })
    }
    reader.onerror = () => reject(reader.error ?? new Error(`Unable to read ${file.name}.`))
    reader.readAsDataURL(file)
  })
}

export function BuyerSellerForm({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState(INITIAL_FORM)
  const [iecCertificate, setIecCertificate] = useState<File | null>(null)
  const [udyamCertificate, setUdyamCertificate] = useState<File | null>(null)
  const [mdSameAsContact, setMdSameAsContact] = useState(false)
  const [contact1, setContact1] = useState<Contact>(EMPTY_CONTACT)
  const [contact2, setContact2] = useState<Contact | null>(null)
  const [products, setProducts] = useState<Record<string, ProductProfile>>(
    Object.fromEntries(PRODUCT_CATEGORIES.map(({ key }) => [key, { ...EMPTY_PRODUCT }]))
  )

  const set = <K extends keyof typeof INITIAL_FORM>(key: K, value: (typeof INITIAL_FORM)[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }
  const setProduct = (key: string, value: Partial<ProductProfile>) => {
    setProducts((current) => ({ ...current, [key]: { ...current[key], ...value } }))
  }

  const validateStep1 = () => {
    const nextErrors: Record<string, string> = {}
    const required: [keyof typeof INITIAL_FORM, string][] = [
      ['registeringAs', 'Please select Buyer or Seller.'],
      ['hasIEC', 'Please select Yes or No.'],
      ['iecNumber', 'IEC No. is required.'],
      ['memberCode', 'Member Code is required.'],
      ['organisationName', 'Organisation Name is required.'],
      ['organisationType', 'Select an organisation type.'],
      ['address', 'Address is required.'],
      ['state', 'Select a state.'],
      ['city', 'Select a city.'],
      ['zip', 'Zip / Pin Code is required.'],
      ['companyEmail', 'Company email is required.'],
      ['pan', 'PAN is required.'],
      ['category', 'Select a category.'],
      ['gender', 'Select a gender.'],
      ['unitType', 'Select a type of unit.'],
      ['startup', 'Please select Yes or No.'],
      ['udyamNumber', 'Udyam Registration Number is required.'],
      ['mdTitle', 'Select a title.'],
      ['mdName', 'MD/CEO name is required.'],
      ['mdDesignation', 'Designation is required.'],
      ['mdMobile', 'MD/CEO mobile number is required.'],
      ['mdEmail', 'MD/CEO email is required.'],
    ]
    required.forEach(([key, message]) => {
      if (!String(form[key]).trim()) nextErrors[key] = message
    })
    if (!/^\d{5}$/.test(form.memberCode)) nextErrors.memberCode = 'Enter a 5-digit EEPC member code.'
    if (!/^\d{6}$/.test(form.zip)) nextErrors.zip = 'Enter a valid 6-digit Zip / Pin Code.'
    if (!isEmail(form.companyEmail)) nextErrors.companyEmail = 'Enter a valid company email address.'
    if (!isEmail(form.mdEmail)) nextErrors.mdEmail = 'Enter a valid email address.'
    if (!/^\d{10}$/.test(form.mdMobile)) nextErrors.mdMobile = 'Enter a valid 10-digit mobile number.'
    if (!/^\d+$/.test(form.eventsParticipated)) nextErrors.eventsParticipated = 'Enter a valid number of events.'
    if (form.phoneStd || form.phoneNumber) {
      if (!/^\d{2,5}$/.test(form.phoneStd) || !/^\d{8}$/.test(form.phoneNumber)) {
        nextErrors.phone = 'Enter a valid STD code and 8-digit phone number.'
      }
    }
    if (!iecCertificate) nextErrors.iecCertificate = 'IEC Certificate is required.'
    if (iecCertificate && (iecCertificate.type !== 'application/pdf' || iecCertificate.size > 5 * 1024 * 1024)) {
      nextErrors.iecCertificate = 'Upload a PDF file no larger than 5MB.'
    }
    if (!udyamCertificate) nextErrors.udyamCertificate = 'Udyam Registration Certificate is required.'
    if (udyamCertificate && (!['application/pdf', 'image/jpeg', 'image/png'].includes(udyamCertificate.type) || udyamCertificate.size > 5 * 1024 * 1024)) {
      nextErrors.udyamCertificate = 'Upload a JPG, PNG, or PDF file no larger than 5MB.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const validateContact = (contact: Contact, prefix: string, result: Record<string, string>) => {
    if (!contact.title) result[`${prefix}.title`] = 'Select a title.'
    if (!contact.name.trim()) result[`${prefix}.name`] = 'Person name is required.'
    if (!contact.designation.trim()) result[`${prefix}.designation`] = 'Designation is required.'
    if (!/^\d{10}$/.test(contact.mobile)) result[`${prefix}.mobile`] = 'Enter a valid 10-digit mobile number.'
    if (!isEmail(contact.email)) result[`${prefix}.email`] = 'Enter a valid email address.'
  }

  const validateStep2 = () => {
    const nextErrors: Record<string, string> = {}
    if (!form.annualTurnover) nextErrors.annualTurnover = 'Select annual turnover.'
    if (!form.annualExportTurnover) nextErrors.annualExportTurnover = 'Select annual export turnover.'
    const effectiveContact1 = mdSameAsContact
      ? { title: form.mdTitle, name: form.mdName, designation: form.mdDesignation, mobile: form.mdMobile, email: form.mdEmail }
      : contact1
    validateContact(effectiveContact1, 'contact1', nextErrors)
    if (contact2) validateContact(contact2, 'contact2', nextErrors)
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const next = () => {
    if (validateStep1()) {
      setStep(2)
      setErrors({})
    }
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!validateStep2()) return

    setSubmitting(true)
    try {
      const effectiveContact1 = mdSameAsContact
        ? { title: form.mdTitle, name: form.mdName, designation: form.mdDesignation, mobile: form.mdMobile, email: form.mdEmail }
        : contact1
      const [iecCertificateFile, udyamCertificateFile] = await Promise.all([
        fileToPayload(iecCertificate),
        fileToPayload(udyamCertificate),
      ])
      const response = await fetch('/api/buyer-seller', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          region: getRegion(form.state),
          iecCertificate: iecCertificateFile,
          udyamCertificate: udyamCertificateFile,
          products: Object.fromEntries(Object.entries(products).map(([key, profile]) => [
            key,
            { selected: profile.selected, products: profile.products, hsCode: profile.hsCode, otherProducts: profile.otherProducts },
          ])),
          contact1: effectiveContact1,
          contact2,
        }),
      })
      const result = await response.json()
      if (result.success) {
        setSubmitted(true)
      } else {
        alert(result.message || 'Submission failed.')
      }
    } catch (error) {
      console.error(error)
      alert('Something went wrong.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <FormSuccess
        title="Buyer-Seller Meet registration received!"
        message={`Thank you, ${form.mdName.split(' ')[0] || 'delegate'}! Your application has been received.`}
      >
        <CtaLink href="/event" variant="primary">View the agenda</CtaLink>
        <CtaLink href="/exhibitor" variant="outline">Browse exhibitors</CtaLink>
      </FormSuccess>
    )
  }

  return (
    <div className={compact ? '' : 'mx-auto max-w-3xl'}>
      <div className="px-4 pt-6 sm:px-8">
        <Stepper step={step} />
      </div>
      <form onSubmit={submit} className="px-4 pb-6 pt-2 sm:px-8">
        <p className="mb-5 text-xs italic text-muted-foreground">Asterisks are Mandatory Fields</p>
        {step === 1 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <Field label="Registering As" required error={errors.registeringAs}>
                <RadioCards name="registeringAs" value={form.registeringAs} onChange={(value) => set('registeringAs', value)} options={[{ value: 'Buyer', label: 'Buyer' }, { value: 'Seller', label: 'Seller' }]} />
              </Field>
            </div>
            <div className="md:col-span-2"><SectionTitle>Basic Details</SectionTitle></div>
            <Field label="Do you have an IEC" required error={errors.hasIEC}>
              <RadioCards name="hasIEC" value={form.hasIEC} onChange={(value) => set('hasIEC', value)} options={[{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }]} />
            </Field>
            <Field label="IEC No." required error={errors.iecNumber}>
              <TextInput value={form.iecNumber} error={!!errors.iecNumber} onChange={(event) => set('iecNumber', event.target.value)} placeholder="Please enter complete Import Export Code No." />
            </Field>
            <Field label="IEC Certificate" required error={errors.iecCertificate}>
              <TextInput type="file" accept="application/pdf,.pdf" error={!!errors.iecCertificate} onChange={(event) => setIecCertificate(event.target.files?.[0] ?? null)} />
              <Hint>Supported format: PDF, Max size: 5MB</Hint>
            </Field>
            <Field label="Member Code" required error={errors.memberCode}>
              <PrefixedInput prefix="M" value={form.memberCode} error={!!errors.memberCode} onChange={(value) => set('memberCode', value.replace(/\D/g, '').slice(0, 5))} placeholder="Please enter your 5 digit EEPC member code" />
            </Field>
            <Field label="Organisation Name" required error={errors.organisationName}>
              <TextInput value={form.organisationName} error={!!errors.organisationName} onChange={(event) => set('organisationName', event.target.value)} />
            </Field>
            <Field label="Type of Organisation" required error={errors.organisationType}>
              <Select value={form.organisationType} error={!!errors.organisationType} onChange={(event) => set('organisationType', event.target.value)}>
                <option value="">Select Organisation Type</option>{ORGANISATION_TYPES.map((option) => <option key={option}>{option}</option>)}
              </Select>
            </Field>
            <Field label="Address" required error={errors.address}>
              <TextInput value={form.address} error={!!errors.address} onChange={(event) => set('address', event.target.value)} autoComplete="street-address" />
            </Field>
            <Field label="Country" required>
              <Select value="India" disabled aria-readonly="true" onChange={() => undefined}>{COUNTRIES.filter((country) => country === 'India').map((country) => <option key={country}>{country}</option>)}</Select>
            </Field>
            <Field label="State" required error={errors.state}>
              <Select value={form.state} error={!!errors.state} onChange={(event) => { set('state', event.target.value); set('city', '') }}>
                <option value="">Select State</option>{Object.keys(STATES_AND_CITIES).map((state) => <option key={state}>{state}</option>)}
              </Select>
              <p className="text-xs italic text-blue-700">Only Maharashtra-Based MSME Units to apply</p>
            </Field>
            <Field label="Region" required>
              <TextInput readOnly value={getRegion(form.state)} placeholder="Select state to auto fill the region" />
            </Field>
            <Field label="City" required error={errors.city}>
              <Select value={form.city} error={!!errors.city} disabled={!form.state} onChange={(event) => set('city', event.target.value)}>
                <option value="">Select City</option>{(STATES_AND_CITIES[form.state] ?? []).map((city) => <option key={city}>{city}</option>)}
              </Select>
            </Field>
            <Field label="Zip / Pin Code" required error={errors.zip}>
              <TextInput inputMode="numeric" maxLength={6} value={form.zip} error={!!errors.zip} onChange={(event) => set('zip', event.target.value.replace(/\D/g, '').slice(0, 6))} />
            </Field>
            <Field label="Phone" error={errors.phone}>
              <LandlineInput std={form.phoneStd} number={form.phoneNumber} onStdChange={(value) => set('phoneStd', value.replace(/\D/g, '').slice(0, 5))} onNumberChange={(value) => set('phoneNumber', value.replace(/\D/g, '').slice(0, 8))} />
            </Field>
            <Field label="Website">
              <TextInput type="url" value={form.website} onChange={(event) => set('website', event.target.value)} placeholder="e.g. www.eepcindia.com" />
            </Field>
            <Field label="Email" required error={errors.companyEmail}>
              <TextInput type="email" value={form.companyEmail} error={!!errors.companyEmail} onChange={(event) => set('companyEmail', event.target.value)} placeholder="Company email address" />
            </Field>
            <Field label="PAN" required error={errors.pan}>
              <TextInput value={form.pan} error={!!errors.pan} onChange={(event) => set('pan', event.target.value.toUpperCase())} />
            </Field>
            <Field label="TAN"><TextInput value={form.tan} onChange={(event) => set('tan', event.target.value.toUpperCase())} /></Field>
            <Field label="CIN No."><TextInput value={form.cin} onChange={(event) => set('cin', event.target.value.toUpperCase())} /></Field>
            <Field label="DIN No. Holder">
              <TextInput value={form.dinHolder} onChange={(event) => set('dinHolder', event.target.value)} placeholder="Any of the Directors / Key Managerial Personnel" />
            </Field>
            <Field label="DIN No."><TextInput value={form.din} onChange={(event) => set('din', event.target.value)} /></Field>
            <Field label="Organisation's GSTN No."><TextInput value={form.gstn} onChange={(event) => set('gstn', event.target.value.toUpperCase())} /></Field>
            <Field label="GST Registered Type">
              <Select value={form.gstRegisteredType} onChange={(event) => set('gstRegisteredType', event.target.value)}>
                <option value="">Select GST Registered Type</option>{GST_TYPES.map((option) => <option key={option}>{option}</option>)}
              </Select>
            </Field>
            <Field label="Category" required error={errors.category}>
              <RadioCards name="category" value={form.category} onChange={(value) => set('category', value)} options={['General', 'SC', 'ST'].map((value) => ({ value, label: value }))} />
            </Field>
            <Field label="Gender" required error={errors.gender}>
              <RadioCards name="gender" value={form.gender} onChange={(value) => set('gender', value)} options={['Male', 'Female', 'Others'].map((value) => ({ value, label: value }))} />
            </Field>
            <Field label="Number of events participated during the current year" required error={errors.eventsParticipated}>
              <TextInput type="number" min={0} value={form.eventsParticipated} error={!!errors.eventsParticipated} onChange={(event) => set('eventsParticipated', event.target.value)} />
            </Field>
            <Field label="Whether participated in the same event previously">
              <RadioCards name="participatedPreviously" value={form.participatedPreviously} onChange={(value) => set('participatedPreviously', value)} options={[{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }]} />
            </Field>

            <div className="mt-2 md:col-span-2"><SectionTitle>Unit Details</SectionTitle></div>
            <Field label="Type of Unit" required error={errors.unitType}>
              <RadioCards name="unitType" value={form.unitType} onChange={(value) => set('unitType', value)} options={[{ value: 'MSME', label: 'MSME' }]} />
            </Field>
            <Field label="Select Organisation Category">
              <RadioCards name="organisationCategory" value={form.organisationCategory} onChange={(value) => set('organisationCategory', value)} options={['Micro', 'Small', 'Medium'].map((value) => ({ value, label: value }))} />
            </Field>
            <Field label="Is your organization a Start Up" required error={errors.startup}>
              <RadioCards name="startup" value={form.startup} onChange={(value) => set('startup', value)} options={[{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }]} />
            </Field>
            <Field label="Udyam Reg. No." required error={errors.udyamNumber}>
              <TextInput value={form.udyamNumber} error={!!errors.udyamNumber} onChange={(event) => set('udyamNumber', event.target.value)} placeholder="Enter Udyam Reg. Number" />
            </Field>
            <Field label="Udyam Reg. Certificate" required error={errors.udyamCertificate}>
              <TextInput type="file" accept="image/jpeg,image/png,application/pdf,.jpg,.jpeg,.png,.pdf" error={!!errors.udyamCertificate} onChange={(event) => setUdyamCertificate(event.target.files?.[0] ?? null)} />
              <Hint>Supported formats: JPG, PNG, PDF; Max size: 5MB</Hint>
            </Field>

            <div className="mt-2 md:col-span-2"><SectionTitle>Details of MD/CEO</SectionTitle></div>
            <Field label="Title" required error={errors.mdTitle}>
              <TitleSelect value={form.mdTitle} error={!!errors.mdTitle} onChange={(value) => set('mdTitle', value)} />
            </Field>
            <Field label="Name" required error={errors.mdName}>
              <TextInput value={form.mdName} error={!!errors.mdName} onChange={(event) => set('mdName', event.target.value)} placeholder="Please enter name of MD/CEO" />
            </Field>
            <Field label="Designation" required error={errors.mdDesignation}>
              <TextInput value={form.mdDesignation} error={!!errors.mdDesignation} onChange={(event) => set('mdDesignation', event.target.value)} />
            </Field>
            <Field label="Mobile" required error={errors.mdMobile}>
              <PhoneInput value={form.mdMobile} error={!!errors.mdMobile} maxLength={10} onChange={(event) => set('mdMobile', event.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10 digit mobile number" />
            </Field>
            <Field label="Email" required error={errors.mdEmail}>
              <TextInput type="email" value={form.mdEmail} error={!!errors.mdEmail} onChange={(event) => set('mdEmail', event.target.value)} />
            </Field>

            <div className="mt-2 flex justify-end md:col-span-2">
              <CtaButton type="button" variant="primary" onClick={next}>Next: Product Profile <ArrowRight className="size-4" /></CtaButton>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="md:col-span-2"><SectionTitle>About Your Business</SectionTitle></div>
            <div className="md:col-span-2">
              <label className="flex items-center gap-3 text-sm font-medium text-foreground">
                <input type="checkbox" checked={form.manufacturingCompany} onChange={(event) => set('manufacturingCompany', event.target.checked)} className="size-4 accent-primary" />
                Manufacturing Company
              </label>
            </div>

            <div className="md:col-span-2"><SectionTitle>Product Profile</SectionTitle></div>
            <div className="space-y-4 md:col-span-2">
              {PRODUCT_CATEGORIES.map(({ key, label, products: options }) => {
                const profile = products[key]
                return (
                  <div key={key} className="grid grid-cols-1 items-start gap-3 rounded-lg border border-border p-3 md:grid-cols-3">
                    <Field label={label}>
                      <label className="mb-2 flex items-center gap-2 text-sm text-foreground">
                        <input type="checkbox" checked={profile.selected} onChange={(event) => setProduct(key, { selected: event.target.checked, products: event.target.checked ? profile.products : [] })} className="size-4 accent-primary" />
                        {label}
                      </label>
                      <Select multiple disabled={!profile.selected} value={profile.products} onChange={(event) => setProduct(key, { products: Array.from(event.target.selectedOptions, (option) => option.value) })} className="min-h-24">
                        {options.map((option) => <option key={option} value={option}>{option}</option>)}
                      </Select>
                      <Hint>Hold Ctrl (Windows) or Command (Mac) to select multiple products</Hint>
                    </Field>
                    <Field label="HS Code">
                      <TextInput value={profile.hsCode} onChange={(event) => setProduct(key, { hsCode: event.target.value })} placeholder="Please enter HS Code" />
                    </Field>
                    <Field label="Others (Please specify)">
                      <TagInput tags={profile.otherProducts} draft={profile.draft} onDraftChange={(draft) => setProduct(key, { draft })} onChange={(otherProducts) => setProduct(key, { otherProducts })} placeholder="Type and press comma to add" />
                    </Field>
                  </div>
                )
              })}
            </div>
            <div className="md:col-span-2">
              <label className="flex items-center gap-3 text-sm font-medium text-foreground">
                <input type="checkbox" checked={form.otherProductCategory} onChange={(event) => set('otherProductCategory', event.target.checked)} className="size-4 accent-primary" />
                Others (In case your Products do not fall under any of the above)
              </label>
            </div>
            <Field label="Annual Turnover 2025-26 (INR)" required error={errors.annualTurnover}>
              <TurnoverSelect value={form.annualTurnover} options={TURNOVER_OPTIONS} error={!!errors.annualTurnover} onChange={(value) => set('annualTurnover', value)} />
            </Field>
            <Field label="Annual Export Turnover 2025-26 (INR)" required error={errors.annualExportTurnover}>
              <TurnoverSelect value={form.annualExportTurnover} options={EXPORT_TURNOVER_OPTIONS} error={!!errors.annualExportTurnover} onChange={(value) => set('annualExportTurnover', value)} />
            </Field>
            <Field label="Countries of Export (If any)">
              <Select multiple value={form.exportCountries} onChange={(event) => set('exportCountries', Array.from(event.target.selectedOptions, (option) => option.value))} className="min-h-24">
                {COUNTRIES.filter((country) => country !== 'India').map((country) => <option key={country} value={country}>{country}</option>)}
              </Select>
            </Field>

            <div className="mt-2 md:col-span-2"><SectionTitle>Contact Person for RBSM Related Formalities</SectionTitle></div>
            <div className="md:col-span-2">
              <label className="flex items-center gap-3 text-sm font-medium text-foreground">
                <input type="checkbox" checked={mdSameAsContact} onChange={(event) => setMdSameAsContact(event.target.checked)} className="size-4 accent-primary" />
                Click if Contact 1 is same as MD/CEO
              </label>
            </div>
            <ContactFields
              contact={contact1}
              prefix="contact1"
              errors={errors}
              disabled={mdSameAsContact}
              value={mdSameAsContact ? { title: form.mdTitle, name: form.mdName, designation: form.mdDesignation, mobile: form.mdMobile, email: form.mdEmail } : contact1}
              onChange={(nextContact) => setContact1(nextContact)}
            />
            {contact2 && (
              <>
                <div className="mt-2 md:col-span-2"><SectionTitle>Contact Person 2</SectionTitle></div>
                <ContactFields contact={contact2} prefix="contact2" errors={errors} onChange={setContact2} />
              </>
            )}
            {!contact2 && (
              <div className="md:col-span-2">
                <button type="button" onClick={() => setContact2({ ...EMPTY_CONTACT })} className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700">
                  ADD CONTACT PERSON 2
                </button>
              </div>
            )}

            <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between md:col-span-2">
              <CtaButton type="button" variant="outline" onClick={() => { setStep(1); setErrors({}) }}>
                <ArrowLeft className="size-4" /> Previous
              </CtaButton>
              <CtaButton type="submit" variant="cta" size="lg" disabled={submitting}>
                <Handshake className="size-5" /> {submitting ? 'Submitting...' : 'Submit'}
              </CtaButton>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="font-heading text-lg font-bold text-foreground">{children}</h3>
}

function Hint({ children }: { children: React.ReactNode }) {
  return <p className="mt-2 text-xs text-muted-foreground">{children}</p>
}

function PrefixedInput({ prefix, value, onChange, error, placeholder }: { prefix: string; value: string; onChange: (value: string) => void; error?: boolean; placeholder?: string }) {
  return (
    <div className={`flex items-stretch overflow-hidden rounded-lg border border-input bg-background shadow-sm ${error ? 'border-destructive' : ''}`}>
      <span className="flex items-center border-r border-input bg-muted px-3.5 text-sm font-medium text-foreground">{prefix}</span>
      <TextInput aria-label="Member code" value={value} error={error} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="rounded-none border-0 shadow-none" />
    </div>
  )
}

function LandlineInput({ std, number, onStdChange, onNumberChange }: { std: string; number: string; onStdChange: (value: string) => void; onNumberChange: (value: string) => void }) {
  return (
    <div className="flex overflow-hidden rounded-lg border border-input bg-background shadow-sm focus-within:border-ring focus-within:ring-4 focus-within:ring-ring/15">
      <span className="flex items-center border-r border-input bg-muted px-3 text-sm font-medium text-foreground">+91</span>
      <input aria-label="STD code" inputMode="numeric" value={std} onChange={(event) => onStdChange(event.target.value)} placeholder="STD" className="w-20 min-w-0 border-r border-input bg-transparent px-2 py-3 text-sm outline-none placeholder:text-muted-foreground" />
      <input aria-label="8 digit phone number" inputMode="numeric" value={number} onChange={(event) => onNumberChange(event.target.value)} placeholder="8 digit number" className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm outline-none placeholder:text-muted-foreground" />
    </div>
  )
}

function TitleSelect({ value, error, disabled, onChange }: { value: string; error?: boolean; disabled?: boolean; onChange: (value: string) => void }) {
  return <Select value={value} error={error} disabled={disabled} onChange={(event) => onChange(event.target.value)}><option value="">Select Title</option>{TITLES.map((title) => <option key={title}>{title}</option>)}</Select>
}

function TurnoverSelect({ value, options, error, onChange }: { value: string; options: string[]; error?: boolean; onChange: (value: string) => void }) {
  return <Select value={value} error={error} onChange={(event) => onChange(event.target.value)}><option value="">Select Title</option>{options.map((option) => <option key={option}>{option}</option>)}</Select>
}

function TagInput({ tags, draft, onDraftChange, onChange, placeholder }: { tags: string[]; draft: string; onDraftChange: (value: string) => void; onChange: (value: string[]) => void; placeholder: string }) {
  const addTags = (value: string) => {
    const newTags = value.split(',').map((tag) => tag.trim()).filter(Boolean)
    if (newTags.length) onChange(Array.from(new Set([...tags, ...newTags])))
  }
  return (
    <div className="min-h-12 rounded-lg border border-input bg-background p-2 shadow-sm focus-within:border-ring focus-within:ring-4 focus-within:ring-ring/15">
      <div className="mb-1 flex flex-wrap gap-1">
        {tags.map((tag) => <button key={tag} type="button" onClick={() => onChange(tags.filter((item) => item !== tag))} className="rounded-full bg-primary/10 px-2 py-1 text-xs text-foreground">{tag} ×</button>)}
      </div>
      <input value={draft} onChange={(event) => { const value = event.target.value; if (value.includes(',')) { addTags(value); onDraftChange('') } else onDraftChange(value) }} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ',') { event.preventDefault(); addTags(draft); onDraftChange('') } }} onBlur={() => { if (draft.trim()) { addTags(draft); onDraftChange('') } }} placeholder={placeholder} className="w-full bg-transparent px-1 py-1 text-sm text-foreground outline-none placeholder:text-muted-foreground" />
    </div>
  )
}

function ContactFields({ contact, value, prefix, errors, disabled, onChange }: { contact: Contact; value?: Contact; prefix: string; errors: Record<string, string>; disabled?: boolean; onChange: (contact: Contact) => void }) {
  const shown = value ?? contact
  const set = (key: keyof Contact, nextValue: string) => onChange({ ...contact, [key]: nextValue })
  return (
    <>
      <Field label="Title" required error={errors[`${prefix}.title`]}>
        <TitleSelect value={shown.title} error={!!errors[`${prefix}.title`]} disabled={disabled} onChange={(next) => set('title', next)} />
      </Field>
      <Field label="Person Name" required error={errors[`${prefix}.name`]}>
        <TextInput value={shown.name} error={!!errors[`${prefix}.name`]} onChange={(event) => set('name', event.target.value)} placeholder="Please enter participant's name" readOnly={disabled} />
      </Field>
      <Field label="Designation" required error={errors[`${prefix}.designation`]}>
        <TextInput value={shown.designation} error={!!errors[`${prefix}.designation`]} onChange={(event) => set('designation', event.target.value)} placeholder="Please enter participant's designation" readOnly={disabled} />
      </Field>
      <Field label="Mobile No." required error={errors[`${prefix}.mobile`]}>
        <PhoneInput value={shown.mobile} error={!!errors[`${prefix}.mobile`]} maxLength={10} onChange={(event) => set('mobile', event.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10 digit mobile number" readOnly={disabled} />
      </Field>
      <Field label="Email Id" required error={errors[`${prefix}.email`]}>
        <TextInput type="email" value={shown.email} error={!!errors[`${prefix}.email`]} onChange={(event) => set('email', event.target.value)} placeholder="Please enter email address" readOnly={disabled} />
      </Field>
    </>
  )
}

function Stepper({ step }: { step: number }) {
  const steps = [{ n: 1, label: 'Basic & Unit Details' }, { n: 2, label: 'Product & Contact Details' }]
  return (
    <div className="flex items-center gap-3">
      {steps.map((item, index) => {
        const done = step > item.n
        const active = step === item.n
        return (
          <div key={item.n} className="flex flex-1 items-center gap-3">
            <div className="flex items-center gap-2.5">
              <span className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${active ? 'bg-primary text-primary-foreground' : done ? 'bg-cta text-cta-foreground' : 'bg-muted text-muted-foreground'}`}>
                {done ? <Check className="size-4" /> : item.n}
              </span>
              <span className={`text-sm font-semibold ${active || done ? 'text-foreground' : 'text-muted-foreground'}`}>{item.label}</span>
            </div>
            {index < steps.length - 1 && <span className={`h-0.5 flex-1 rounded-full ${step > 1 ? 'bg-cta' : 'bg-border'}`} />}
          </div>
        )
      })}
    </div>
  )
}

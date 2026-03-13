import { useState, useRef, Fragment } from 'react'
import styled, { keyframes } from 'styled-components'
import { useLang } from '../LangContext'
import { translations } from '../translations'

// ─── CONFIG — EDIT HERE ────────────────────────────────────────────────────────
const BOT_TOKEN = '8634055813:AAHMOLZR9Vn6vzA09q8Fc8gqvDcrIX_pVsM'
const CHAT_ID = '-1003667881815'
const TELEGRAM_HANDLE = '@s2ava_2'
const TELEGRAM_URL = 'https://t.me/s2ava_2'
const MAX_FILES = 5
const MAX_FILE_SIZE = 5 * 1024 * 1024
// ──────────────────────────────────────────────────────────────────────────────

// ─── MESSAGE FORMAT ───────────────────────────────────────────────────────────
function formatMessage(data) {
  const websiteStr =
    data.hasWebsite === 'yes'
      ? `Yes — ${data.websiteUrl || '(URL not provided)'}`
      : 'No'

  const logoMap = { yes: 'Yes', no: 'No', 'in-progress': 'In progress' }
  const photosMap = { yes: 'Yes', no: 'No', later: 'Will provide later' }

  const actionOpts = translations.en.form.step3.visitorAction.options
  const actions =
    data.visitorActions
      .map((on, i) => (on ? actionOpts[i] : null))
      .filter(Boolean)
      .join(', ') || '—'

  const filesStr =
    data.files.length > 0 ? `${data.files.length} attached` : 'None'

  return `🔔 New project request

👤 Name: ${data.name}
📞 Phone: ${data.phone}
🏢 Business: ${data.business}
🎯 Niche: ${data.niche}
📍 Location: ${data.location}
🌐 Has website: ${websiteStr}

🎨 Has logo: ${logoMap[data.hasLogo] || '—'}
📸 Has photos: ${photosMap[data.hasPhotos] || '—'}
🎨 Color preferences: ${data.colors || '—'}
🔗 Reference sites: ${data.references || '—'}
📝 Text preferences: ${data.textContent || '—'}

✅ Desired visitor action: ${actions}
💬 Additional notes: ${data.notes || '—'}
📎 Files: ${filesStr}`
}

async function sendToTelegram(data) {
  const res = await fetch(
    `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text: formatMessage(data) }),
    }
  )
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.description || 'Failed to send')
  }
  for (const file of data.files) {
    const fd = new FormData()
    fd.append('chat_id', CHAT_ID)
    fd.append('caption', file.name)
    const isImg = file.type.startsWith('image/')
    fd.append(isImg ? 'photo' : 'document', file)
    await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/${isImg ? 'sendPhoto' : 'sendDocument'}`,
      { method: 'POST', body: fd }
    )
  }
}

// ─── KEYFRAMES ────────────────────────────────────────────────────────────────
const spin = keyframes`
  to { transform: rotate(360deg); }
`

// ─── SECTION LAYOUT ───────────────────────────────────────────────────────────
const Section = styled.section`
  padding: 120px 40px;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 80px 24px;
  }
`

const GlowBg = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse 50% 60% at 50% 30%,
    ${({ theme }) => theme.accentA1} 0%,
    transparent 65%
  );
  pointer-events: none;
`

const SectionLabel = styled.p`
  font-size: 11px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textFaint};
  margin-bottom: 24px;
  text-align: center;
`

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: clamp(60px, 10vw, 130px);
  line-height: 0.92;
  margin-bottom: 48px;
  text-align: center;
`

const TitleWhite = styled.span`
  color: ${({ theme }) => theme.text};
  display: block;
  margin-bottom: 30px;
`

const TitleAccent = styled.span`
  color: ${({ theme }) => theme.accent};
  display: block;
`

const TikTokLine = styled.p`
  margin-top: 24px;
  font-size: 14px;
  color: ${({ theme }) => theme.textSubtle};
  text-align: center;
`

const TelegramHandle = styled.a`
  color: ${({ theme }) => theme.accentA6};
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.accent};
  }
`

// ─── FORM CONTAINER ───────────────────────────────────────────────────────────
const FormWrap = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 40px;
  max-width: 640px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 24px 20px;
    border-radius: 12px;
  }
`

const StepWrapper = styled.div`
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateY(${({ $visible }) => ($visible ? '0px' : '8px')});
  transition: opacity 0.2s ease, transform 0.2s ease;
`

const StepHeading = styled.h3`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 26px;
  color: ${({ theme }) => theme.text};
  letter-spacing: 0.02em;
  margin-bottom: 24px;
`

const FieldsCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`

// ─── PROGRESS BAR ─────────────────────────────────────────────────────────────
const ProgressWrap = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 36px;
`

const StepNode = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`

const StepCircle = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 500;
  transition: background 0.3s, color 0.3s, border-color 0.3s;

  ${({ $active, $completed, theme }) =>
    $active || $completed
      ? `
    background: ${theme.accent};
    color: ${theme.dark};
    border: none;
  `
      : `
    background: transparent;
    border: 1px solid rgba(255,255,255,0.15);
    color: rgba(245,242,237,0.25);
  `}
`

const StepNodeLabel = styled.span`
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  text-align: center;
  white-space: nowrap;
  color: ${({ $active }) =>
    $active ? 'rgba(245,242,237,0.65)' : 'rgba(245,242,237,0.2)'};
  transition: color 0.3s;

  @media (max-width: 420px) {
    display: none;
  }
`

const ProgressLine = styled.div`
  flex: 1;
  height: 1px;
  margin: 15px 8px 0;
  background: ${({ $filled, theme }) =>
    $filled ? theme.accentA4 : theme.border};
  transition: background 0.4s;
`

// ─── FIELD PRIMITIVES ─────────────────────────────────────────────────────────
const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
`

const FieldLabel = styled.label`
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textFaint};
  margin-bottom: 8px;
  display: block;
`

const RequiredMark = styled.span`
  color: ${({ theme }) => theme.accent};
  margin-left: 3px;
`

const Input = styled.input`
  width: 100%;
  height: 48px;
  background: ${({ theme }) => theme.formInput};
  border: 1px solid
    ${({ $error, theme }) =>
      $error ? 'rgba(255,80,80,0.5)' : theme.border};
  border-radius: 10px;
  padding: 0 16px;
  font-size: 16px;
  font-family: ${({ theme }) => theme.fontBody};
  font-weight: 300;
  color: ${({ theme }) => theme.text};
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder {
    color: ${({ theme }) => theme.textPlaceholder};
  }

  &:focus {
    border-color: ${({ $error, theme }) =>
      $error ? 'rgba(255,80,80,0.8)' : theme.accent};
    box-shadow: 0 0 0 3px
      ${({ $error }) =>
        $error ? 'rgba(255,80,80,0.07)' : 'rgba(200,245,66,0.07)'};
  }
`

const Textarea = styled.textarea`
  width: 100%;
  min-height: 100px;
  background: ${({ theme }) => theme.formInput};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 10px;
  padding: 14px 16px;
  font-size: 16px;
  font-family: ${({ theme }) => theme.fontBody};
  font-weight: 300;
  color: ${({ theme }) => theme.text};
  outline: none;
  resize: vertical;
  line-height: 1.6;
  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder {
    color: ${({ theme }) => theme.textPlaceholder};
  }

  &:focus {
    border-color: ${({ theme }) => theme.accent};
    box-shadow: 0 0 0 3px rgba(200, 245, 66, 0.07);
  }
`

const HintText = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.textFaint};
  margin-top: 7px;
  line-height: 1.5;
`

const ErrorHint = styled.span`
  font-size: 11px;
  color: rgba(255, 80, 80, 0.85);
  margin-top: 6px;
  display: block;
`

// ─── PILL TOGGLES ─────────────────────────────────────────────────────────────
const PillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 2px;
`

const Pill = styled.button`
  padding: 8px 20px;
  border-radius: 100px;
  font-size: 13px;
  font-family: ${({ theme }) => theme.fontBody};
  font-weight: ${({ $active }) => ($active ? '500' : '300')};
  cursor: pointer;
  transition: all 0.18s;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.accent : theme.border};
  background: ${({ $active, theme }) =>
    $active ? theme.accent : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.dark : theme.textMuted};

  &:hover {
    border-color: ${({ $active, theme }) =>
      $active ? theme.accent : theme.borderStrong};
    color: ${({ $active, theme }) =>
      $active ? theme.dark : theme.text};
  }
`

// ─── SLIDE-IN FIELD ───────────────────────────────────────────────────────────
const SlideIn = styled.div`
  max-height: ${({ $show }) => ($show ? '72px' : '0px')};
  opacity: ${({ $show }) => ($show ? 1 : 0)};
  overflow: hidden;
  transition: max-height 0.3s ease, opacity 0.3s ease, margin-top 0.3s ease;
  margin-top: ${({ $show }) => ($show ? '14px' : '0px')};
`

// ─── FILE UPLOAD ──────────────────────────────────────────────────────────────
const DropZone = styled.div`
  border: 1.5px dashed ${({ theme }) => theme.borderStrong};
  border-radius: 10px;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
  text-align: center;

  &:hover {
    border-color: ${({ theme }) => theme.accent};
    background: rgba(200, 245, 66, 0.025);
  }
`

const FileInputHidden = styled.input`
  display: none;
`

const DropIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${({ theme }) => theme.accentA1};
  border: 1px solid ${({ theme }) => theme.accentA2};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 2px;
  color: ${({ theme }) => theme.accent};
`

const DropLabel = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.textMuted};
`

const DropHint = styled.span`
  font-size: 11px;
  color: ${({ theme }) => theme.textFaint};
  letter-spacing: 0.03em;
`

const FilePreviewRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 14px;
`

const FileItem = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  width: 64px;
`

const ThumbImg = styled.img`
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 7px;
  border: 1px solid ${({ theme }) => theme.border};
`

const FileIconBox = styled.div`
  width: 64px;
  height: 64px;
  background: ${({ theme }) => theme.border};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 7px;
  display: flex;
  align-items: center;
  justify-content: center;
`

const FileItemName = styled.span`
  font-size: 10px;
  color: ${({ theme }) => theme.textFaint};
  text-align: center;
  max-width: 64px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

const RemoveBtn = styled.button`
  position: absolute;
  top: -5px;
  right: -5px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: rgba(255, 70, 70, 0.85);
  border: none;
  color: white;
  font-size: 11px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  transition: background 0.15s;

  &:hover {
    background: rgba(255, 70, 70, 1);
  }
`

// ─── BUTTONS ──────────────────────────────────────────────────────────────────
const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 32px;
`

const BackBtn = styled.button`
  padding: 0 24px;
  height: 52px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 100px;
  background: transparent;
  color: ${({ theme }) => theme.textMuted};
  font-size: 14px;
  font-family: ${({ theme }) => theme.fontBody};
  cursor: pointer;
  flex-shrink: 0;
  transition: border-color 0.2s, color 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.borderStrong};
    color: ${({ theme }) => theme.text};
  }
`

const NextBtn = styled.button`
  flex: 1;
  height: 52px;
  background: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.dark};
  border: none;
  border-radius: 100px;
  font-size: 15px;
  font-weight: 500;
  font-family: ${({ theme }) => theme.fontBody};
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.88;
  }
`

const SubmitBtn = styled.button`
  flex: 1;
  height: 52px;
  background: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.dark};
  border: none;
  border-radius: 100px;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 22px;
  letter-spacing: 0.06em;
  cursor: ${({ $loading }) => ($loading ? 'not-allowed' : 'pointer')};
  opacity: ${({ $loading }) => ($loading ? 0.7 : 1)};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: opacity 0.2s;

  &:hover:not(:disabled) {
    opacity: 0.88;
  }
`

const Spinner = styled.span`
  width: 18px;
  height: 18px;
  border: 2px solid rgba(10, 10, 10, 0.25);
  border-top-color: #0a0a0a;
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
  display: inline-block;
  flex-shrink: 0;
`

const FormErrorMsg = styled.p`
  margin-top: 14px;
  font-size: 13px;
  color: rgba(255, 80, 80, 0.9);
  text-align: center;
`

// ─── SUCCESS STATE ────────────────────────────────────────────────────────────
const SuccessWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 40px 0;
  text-align: center;
`

const SuccessIconWrap = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: ${({ theme }) => theme.accentA1};
  border: 1px solid ${({ theme }) => theme.accentA3};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.accent};
`

const SuccessTitle = styled.h3`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 32px;
  color: ${({ theme }) => theme.text};
  letter-spacing: 0.02em;
`

const SuccessMsg = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.textMuted};
  line-height: 1.7;
  max-width: 340px;
`

// ─── PROGRESS BAR COMPONENT ───────────────────────────────────────────────────
function ProgressBar({ step, labels }) {
  return (
    <ProgressWrap>
      {[1, 2, 3].map((s, i) => (
        <Fragment key={s}>
          <StepNode>
            <StepCircle $active={step === s} $completed={step > s}>
              {step > s ? (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2 6L5 9L10 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                s
              )}
            </StepCircle>
            <StepNodeLabel $active={step >= s}>{labels[i]}</StepNodeLabel>
          </StepNode>
          {i < 2 && <ProgressLine $filled={step > i + 1} />}
        </Fragment>
      ))}
    </ProgressWrap>
  )
}

// ─── FILE UPLOAD COMPONENT ────────────────────────────────────────────────────
function FileUpload({ files, onChange, labels }) {
  const inputRef = useRef(null)

  function processFiles(incoming) {
    const next = [...files]
    for (const file of incoming) {
      if (next.length >= MAX_FILES) break
      if (file.size > MAX_FILE_SIZE) continue
      next.push(file)
    }
    onChange(next)
  }

  function handleInputChange(e) {
    processFiles(Array.from(e.target.files))
    e.target.value = ''
  }

  function handleDrop(e) {
    e.preventDefault()
    processFiles(Array.from(e.dataTransfer.files))
  }

  function removeFile(index) {
    onChange(files.filter((_, i) => i !== index))
  }

  return (
    <>
      <DropZone
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
      >
        <DropIcon>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 2V10M8 2L5 5M8 2L11 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 12H14"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </DropIcon>
        <DropLabel>{labels.dropzone}</DropLabel>
        <DropHint>{labels.hint}</DropHint>
      </DropZone>

      <FileInputHidden
        ref={inputRef}
        type="file"
        multiple
        accept="image/*,.pdf"
        onChange={handleInputChange}
      />

      {files.length > 0 && (
        <FilePreviewRow>
          {files.map((file, i) => (
            <FileItem key={i}>
              {file.type.startsWith('image/') ? (
                <ThumbImg
                  src={URL.createObjectURL(file)}
                  alt={file.name}
                />
              ) : (
                <FileIconBox>
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <rect
                      x="4"
                      y="2"
                      width="14"
                      height="18"
                      rx="2"
                      stroke="rgba(245,242,237,0.3)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M7 7H15M7 11H15M7 15H11"
                      stroke="rgba(245,242,237,0.3)"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </FileIconBox>
              )}
              <FileItemName title={file.name}>{file.name}</FileItemName>
              <RemoveBtn onClick={() => removeFile(i)} aria-label="Remove file">
                ×
              </RemoveBtn>
            </FileItem>
          ))}
        </FilePreviewRow>
      )}
    </>
  )
}

// ─── MAIN CONTACT COMPONENT ───────────────────────────────────────────────────
const INITIAL_FORM = {
  name: '',
  phone: '',
  business: '',
  niche: '',
  location: '',
  hasWebsite: null,
  websiteUrl: '',
  hasLogo: null,
  hasPhotos: null,
  colors: '',
  references: '',
  textContent: '',
  visitorActions: [false, false, false, false, false, false],
  notes: '',
  files: [],
}

export default function Contact() {
  const { t } = useLang()

  const [step, setStep] = useState(1)
  const [visible, setVisible] = useState(true)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  function update(field, value) {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: false }))
  }

  function toggleVisitorAction(index) {
    const next = [...formData.visitorActions]
    next[index] = !next[index]
    setFormData(prev => ({ ...prev, visitorActions: next }))
    if (errors.visitorActions) setErrors(prev => ({ ...prev, visitorActions: false }))
  }

  function validateStep(s) {
    const e = {}
    if (s === 1) {
      if (!formData.name.trim()) e.name = true
      if (!formData.phone.trim()) e.phone = true
      if (!formData.business.trim()) e.business = true
      if (!formData.niche.trim()) e.niche = true
      if (!formData.location.trim()) e.location = true
      if (!formData.hasWebsite) e.hasWebsite = true
      if (formData.hasWebsite === 'yes' && !formData.websiteUrl.trim())
        e.websiteUrl = true
    }
    if (s === 2) {
      if (!formData.hasLogo) e.hasLogo = true
      if (!formData.hasPhotos) e.hasPhotos = true
    }
    if (s === 3) {
      if (!formData.visitorActions.some(Boolean)) e.visitorActions = true
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function transition(newStep) {
    setVisible(false)
    setTimeout(() => {
      setStep(newStep)
      setVisible(true)
    }, 200)
  }

  function goNext() {
    if (!validateStep(step)) return
    transition(step + 1)
  }

  function goBack() {
    setErrors({})
    transition(step - 1)
  }

  async function handleSubmit() {
    if (!validateStep(3)) return
    setIsSubmitting(true)
    setSubmitError(null)
    try {
      await sendToTelegram(formData)
      setSubmitted(true)
    } catch {
      setSubmitError(t.form.error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const f1 = t.form.step1
  const f2 = t.form.step2
  const f3 = t.form.step3

  return (
    <Section id="contact">
      <GlowBg />

      <SectionLabel>{t.contact.label}</SectionLabel>

      <Title>
        <TitleWhite>{t.contact.line1}</TitleWhite>
        <TitleAccent>{t.contact.line2}</TitleAccent>
      </Title>

      <FormWrap>
        {submitted ? (
          <SuccessWrap>
            <SuccessIconWrap>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path
                  d="M6 14L11 19L22 8"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </SuccessIconWrap>
            <SuccessTitle>{t.form.success.title}</SuccessTitle>
            <SuccessMsg>{t.form.success.message}</SuccessMsg>
          </SuccessWrap>
        ) : (
          <>
            <ProgressBar step={step} labels={t.form.steps} />

            <StepWrapper $visible={visible}>
              {/* ── STEP 1 ───────────────────────────────────────────── */}
              {step === 1 && (
                <FieldsCol>
                  <StepHeading>{f1.title}</StepHeading>

                  <FieldGroup>
                    <FieldLabel htmlFor="cf-name">
                      {f1.name.label}
                      <RequiredMark>*</RequiredMark>
                    </FieldLabel>
                    <Input
                      id="cf-name"
                      type="text"
                      placeholder={f1.name.placeholder}
                      value={formData.name}
                      onChange={e => update('name', e.target.value)}
                      $error={errors.name}
                    />
                    {errors.name && <ErrorHint>{t.form.required}</ErrorHint>}
                  </FieldGroup>

                  <FieldGroup>
                    <FieldLabel htmlFor="cf-phone">
                      {f1.phone.label}
                      <RequiredMark>*</RequiredMark>
                    </FieldLabel>
                    <Input
                      id="cf-phone"
                      type="tel"
                      placeholder={f1.phone.placeholder}
                      value={formData.phone}
                      onChange={e => update('phone', e.target.value)}
                      $error={errors.phone}
                    />
                    {errors.phone && <ErrorHint>{t.form.required}</ErrorHint>}
                  </FieldGroup>

                  <FieldGroup>
                    <FieldLabel htmlFor="cf-business">
                      {f1.business.label}
                      <RequiredMark>*</RequiredMark>
                    </FieldLabel>
                    <Input
                      id="cf-business"
                      type="text"
                      placeholder={f1.business.placeholder}
                      value={formData.business}
                      onChange={e => update('business', e.target.value)}
                      $error={errors.business}
                    />
                    {errors.business && <ErrorHint>{t.form.required}</ErrorHint>}
                  </FieldGroup>

                  <FieldGroup>
                    <FieldLabel htmlFor="cf-niche">
                      {f1.niche.label}
                      <RequiredMark>*</RequiredMark>
                    </FieldLabel>
                    <Input
                      id="cf-niche"
                      type="text"
                      placeholder={f1.niche.placeholder}
                      value={formData.niche}
                      onChange={e => update('niche', e.target.value)}
                      $error={errors.niche}
                    />
                    {errors.niche && <ErrorHint>{t.form.required}</ErrorHint>}
                  </FieldGroup>

                  <FieldGroup>
                    <FieldLabel htmlFor="cf-location">
                      {f1.location.label}
                      <RequiredMark>*</RequiredMark>
                    </FieldLabel>
                    <Input
                      id="cf-location"
                      type="text"
                      placeholder={f1.location.placeholder}
                      value={formData.location}
                      onChange={e => update('location', e.target.value)}
                      $error={errors.location}
                    />
                    {errors.location && <ErrorHint>{t.form.required}</ErrorHint>}
                  </FieldGroup>

                  <FieldGroup>
                    <FieldLabel>
                      {f1.hasWebsite.label}
                      <RequiredMark>*</RequiredMark>
                    </FieldLabel>
                    <PillRow>
                      <Pill
                        type="button"
                        $active={formData.hasWebsite === 'yes'}
                        onClick={() => update('hasWebsite', 'yes')}
                      >
                        {f1.hasWebsite.yes}
                      </Pill>
                      <Pill
                        type="button"
                        $active={formData.hasWebsite === 'no'}
                        onClick={() => {
                          update('hasWebsite', 'no')
                          update('websiteUrl', '')
                        }}
                      >
                        {f1.hasWebsite.no}
                      </Pill>
                    </PillRow>
                    {errors.hasWebsite && (
                      <ErrorHint>{t.form.required}</ErrorHint>
                    )}
                    <SlideIn $show={formData.hasWebsite === 'yes'}>
                      <Input
                        type="url"
                        placeholder={f1.websiteUrl.placeholder}
                        value={formData.websiteUrl}
                        onChange={e => update('websiteUrl', e.target.value)}
                        $error={errors.websiteUrl}
                      />
                      {errors.websiteUrl && (
                        <ErrorHint>{t.form.required}</ErrorHint>
                      )}
                    </SlideIn>
                  </FieldGroup>
                </FieldsCol>
              )}

              {/* ── STEP 2 ───────────────────────────────────────────── */}
              {step === 2 && (
                <FieldsCol>
                  <StepHeading>{f2.title}</StepHeading>

                  <FieldGroup>
                    <FieldLabel>
                      {f2.hasLogo.label}
                      <RequiredMark>*</RequiredMark>
                    </FieldLabel>
                    <PillRow>
                      {[
                        { val: 'yes', label: f2.hasLogo.yes },
                        { val: 'no', label: f2.hasLogo.no },
                        { val: 'in-progress', label: f2.hasLogo.inProgress },
                      ].map(opt => (
                        <Pill
                          key={opt.val}
                          type="button"
                          $active={formData.hasLogo === opt.val}
                          onClick={() => update('hasLogo', opt.val)}
                        >
                          {opt.label}
                        </Pill>
                      ))}
                    </PillRow>
                    {errors.hasLogo && <ErrorHint>{t.form.required}</ErrorHint>}
                  </FieldGroup>

                  <FieldGroup>
                    <FieldLabel>
                      {f2.hasPhotos.label}
                      <RequiredMark>*</RequiredMark>
                    </FieldLabel>
                    <PillRow>
                      {[
                        { val: 'yes', label: f2.hasPhotos.yes },
                        { val: 'no', label: f2.hasPhotos.no },
                        { val: 'later', label: f2.hasPhotos.later },
                      ].map(opt => (
                        <Pill
                          key={opt.val}
                          type="button"
                          $active={formData.hasPhotos === opt.val}
                          onClick={() => update('hasPhotos', opt.val)}
                        >
                          {opt.label}
                        </Pill>
                      ))}
                    </PillRow>
                    {errors.hasPhotos && (
                      <ErrorHint>{t.form.required}</ErrorHint>
                    )}
                    <HintText>{f2.hasPhotos.hint}</HintText>
                  </FieldGroup>

                  <FieldGroup>
                    <FieldLabel htmlFor="cf-colors">{f2.colors.label}</FieldLabel>
                    <Textarea
                      id="cf-colors"
                      placeholder={f2.colors.placeholder}
                      value={formData.colors}
                      onChange={e => update('colors', e.target.value)}
                    />
                  </FieldGroup>

                  <FieldGroup>
                    <FieldLabel htmlFor="cf-refs">{f2.references.label}</FieldLabel>
                    <Textarea
                      id="cf-refs"
                      placeholder={f2.references.placeholder}
                      value={formData.references}
                      onChange={e => update('references', e.target.value)}
                    />
                  </FieldGroup>

                  <FieldGroup>
                    <FieldLabel htmlFor="cf-text">{f2.textContent.label}</FieldLabel>
                    <Textarea
                      id="cf-text"
                      placeholder={f2.textContent.placeholder}
                      value={formData.textContent}
                      onChange={e => update('textContent', e.target.value)}
                    />
                  </FieldGroup>
                </FieldsCol>
              )}

              {/* ── STEP 3 ───────────────────────────────────────────── */}
              {step === 3 && (
                <FieldsCol>
                  <StepHeading>{f3.title}</StepHeading>

                  <FieldGroup>
                    <FieldLabel>
                      {f3.visitorAction.label}
                      <RequiredMark>*</RequiredMark>
                    </FieldLabel>
                    <PillRow>
                      {f3.visitorAction.options.map((opt, i) => (
                        <Pill
                          key={i}
                          type="button"
                          $active={formData.visitorActions[i]}
                          onClick={() => toggleVisitorAction(i)}
                        >
                          {opt}
                        </Pill>
                      ))}
                    </PillRow>
                    {errors.visitorActions && (
                      <ErrorHint>{t.form.required}</ErrorHint>
                    )}
                  </FieldGroup>

                  <FieldGroup>
                    <FieldLabel htmlFor="cf-notes">{f3.notes.label}</FieldLabel>
                    <Textarea
                      id="cf-notes"
                      placeholder={f3.notes.placeholder}
                      value={formData.notes}
                      onChange={e => update('notes', e.target.value)}
                    />
                  </FieldGroup>

                  <FieldGroup>
                    <FieldLabel>{f3.files.label}</FieldLabel>
                    <FileUpload
                      files={formData.files}
                      onChange={files => update('files', files)}
                      labels={f3.files}
                    />
                  </FieldGroup>
                </FieldsCol>
              )}
            </StepWrapper>

            <ButtonRow>
              {step > 1 && (
                <BackBtn type="button" onClick={goBack}>
                  {t.form.buttons.back}
                </BackBtn>
              )}
              {step < 3 ? (
                <NextBtn type="button" onClick={goNext}>
                  {t.form.buttons.next}
                </NextBtn>
              ) : (
                <SubmitBtn
                  type="button"
                  onClick={handleSubmit}
                  $loading={isSubmitting}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Spinner />
                      {t.form.buttons.sending}
                    </>
                  ) : (
                    t.form.buttons.submit
                  )}
                </SubmitBtn>
              )}
            </ButtonRow>

            {submitError && <FormErrorMsg>{submitError}</FormErrorMsg>}
          </>
        )}
      </FormWrap>

      <TikTokLine>
        {t.contact.telegram}{' '}
        <TelegramHandle href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
          {TELEGRAM_HANDLE}
        </TelegramHandle>
      </TikTokLine>
    </Section>
  )
}

import { useState } from 'react'
import { Icon } from './Icon'

export function PixKey({ pixKey, labelClassName, valueClassName, actionClassName, noticeClassName }: {
  pixKey: string
  labelClassName?: string
  valueClassName?: string
  actionClassName?: string
  noticeClassName?: string
}) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')

  async function copyPix() {
    try {
      await navigator.clipboard.writeText(pixKey)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return <>
    <p className={labelClassName}>Chave Pix</p>
    <p className={valueClassName}>{pixKey}</p>
    <button className={actionClassName} onClick={copyPix}>{copyStatus === 'copied' ? 'Chave copiada' : 'Copiar chave Pix'} <Icon name={copyStatus === 'copied' ? 'check' : 'arrow'} size={17}/></button>
    {copyStatus === 'error' && <p className={noticeClassName}>Não foi possível copiar. Você pode selecionar a chave acima.</p>}
  </>
}

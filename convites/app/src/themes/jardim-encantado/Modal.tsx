import { useId } from 'react'
import { Dialog } from '../../components/Dialog'
import { Icon } from '../../components/Icon'

export function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  const titleId = useId()

  return <Dialog className="modal" labelledBy={titleId} onClose={onClose}>
    <div className="modal__inner">
      <button className="modal__close" aria-label="Fechar" onClick={onClose}><Icon name="close" size={19}/></button>
      <div className="modal__ornament"><Icon name="sparkle" size={22}/></div>
      <h2 id={titleId}>{title}</h2>
      {children}
    </div>
  </Dialog>
}

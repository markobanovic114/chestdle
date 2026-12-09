import { useEffect, useRef } from 'react'
import { GRID_SIZE } from '@chestdle/shared'
import './HowToPlay.css'

type HowToPlayProps = {
  open: boolean
  onClose: () => void
}

function HowToPlay({ open, onClose }: HowToPlayProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="howto"
      aria-labelledby="howto-title"
      onClose={onClose}
      // Clicking the dimmed area around the box closes it.
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="howto-inner">
        <div className="howto-header">
          <h2 id="howto-title">Kako igrati</h2>
          <button type="button" className="howto-close" onClick={onClose} aria-label="Zatvori">
            ×
          </button>
        </div>

        <p>
          Svaki dan dobivaš novu sobu na mreži od {GRID_SIZE} × {GRID_SIZE} polja. Soba je ista
          za sve igrače.
        </p>

        <h3>Cilj</h3>
        <p>
          Kreni iz donjeg reda i dođi do škrinje u gornjem redu u što manje koraka.
        </p>

        <h3>Kretanje</h3>
        <p>Možeš se kretati gore, dolje, lijevo i desno, jedno polje po koraku.</p>

        <h3>Polja</h3>
        <ul className="howto-list">
          <li>
            <strong>Zid</strong> je prepreka kroz koju ne možeš proći.
          </li>
          <li>
            <strong>Vrata</strong> dolaze u paru. Kad uđeš na jedna, prebacuješ se na druga.
          </li>
          <li>
            <strong>Novčić</strong> oduzima 3 od tvog ukupnog rezultata.
          </li>
          <li>
            <strong>Šiljci</strong> blokiraju prolaz na svaki drugi korak.
          </li>
          <li>
            <strong>Škrinja</strong> je cilj u gornjem redu.
          </li>
        </ul>

        <h3>Rezultat</h3>
        <p>Rezultat je broj koraka, umanjen za 3 za svaki skupljeni novčić. Manji rezultat je bolji.</p>

        <button type="button" className="howto-play" onClick={onClose}>
          Igraj
        </button>
      </div>
    </dialog>
  )
}

export default HowToPlay

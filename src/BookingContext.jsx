import { createContext, useContext, useState } from 'react'

const Ctx = createContext({ isOpen: false, openModal: () => {}, closeModal: () => {} })

export function BookingProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <Ctx.Provider value={{ isOpen, openModal: () => setIsOpen(true), closeModal: () => setIsOpen(false) }}>
      {children}
    </Ctx.Provider>
  )
}

export const useBooking = () => useContext(Ctx)

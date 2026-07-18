import { createContext, useContext, useState, useEffect, Children } from 'react'

// Strip trailing slash: '/Hirage-homes-website/' → '/Hirage-homes-website'
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

function stripBase(pathname) {
  return pathname.startsWith(BASE) ? pathname.slice(BASE.length) || '/' : pathname
}

const Ctx = createContext({ path: '/', setPath: () => {} })

export function Router({ children }) {
  const [path, setPath] = useState(() => stripBase(window.location.pathname))

  useEffect(() => {
    const onPop = () => setPath(stripBase(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  return <Ctx.Provider value={{ path, setPath }}>{children}</Ctx.Provider>
}

export function useLocation() {
  const { path } = useContext(Ctx)
  return { pathname: path }
}

export function Link({ to, children, className, style, onClick }) {
  const { setPath } = useContext(Ctx)
  const handle = (e) => {
    e.preventDefault()
    window.history.pushState({}, '', BASE + to)
    setPath(to)
    window.scrollTo(0, 0)
    onClick?.()
  }
  return <a href={BASE + to} className={className} style={style} onClick={handle}>{children}</a>
}

export function Routes({ children }) {
  const { path } = useContext(Ctx)
  const routes = Children.toArray(children)
  return routes.find(r => r.props.path === path)?.props.element
    ?? routes.find(r => r.props.path === '*')?.props.element
    ?? null
}

export function Route({ path, element }) {
  return null
}

import { cn } from '@/lib/utils'
import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import CTA, { CTAProps } from './sections/shared/cta'
import Footer from './sections/shared/footer'
import Navbar from './sections/shared/navbar'

interface LayoutProps {
    children: React.ReactNode
    className?: string
    cta?: CTAProps
    props?: React.HTMLAttributes<HTMLDivElement>
}

const ScrollToTop = () => {
    const { pathname, hash } = useLocation()

    useEffect(() => {
        if (!hash) { window.scrollTo(0, 0); return }
        const id = decodeURIComponent(hash.slice(1))
        const scroll = () => { const target = document.getElementById(id); if (target) { target.scrollIntoView(); return true } return false }
        if (scroll()) return
        const observer = new MutationObserver(() => { if (scroll()) observer.disconnect() })
        observer.observe(document.body, { childList: true, subtree: true })
        return () => observer.disconnect()
    }, [pathname, hash])

    return null
}

const Layout = ({ children, className, cta, ...props }: LayoutProps) => {
    return (
        <main className={cn("min-h-screen", className)} {...props}>
            <ScrollToTop />
            <Navbar />
            {children}
            <CTA {...cta} />
            <Footer />
        </main>
    )
}

export default Layout
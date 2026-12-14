import { useEffect, useRef, useState } from 'react'
import { ChevronDown, House } from 'lucide-react'
import { useUi } from '../../ui/UiProvider'
import { ParkInfoModal, ProfileModal } from '../UserMenuPages'
import './bizHeader.css'

export function BizHomeBtn() {
  const { closeView } = useUi()
  return (
    <button className="eg-home" title="返回首页" onClick={closeView}>
      <House size={18} strokeWidth={2.2} />
    </button>
  )
}

export function BizUserMenu({ name = '蒙文宝' }: { name?: string }) {
  const { navigate } = useUi()
  const [open, setOpen] = useState(false)
  const [profile, setProfile] = useState(false)
  const [parks, setParks] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  return (
    <div className="eg-user" ref={ref}>
      <button className="eg-user__trigger" onClick={() => setOpen((v) => !v)} aria-label="用户菜单">
        <span className="eg-user__avatar">{name.slice(0, 1)}</span>
        <span className="eg-user__name">{name}</span>
        <ChevronDown size={13} className={open ? 'is-open' : ''} />
      </button>
      {open && (
        <div className="eg-user__menu">
          <div className="eg-user__role">超级管理员</div>
          <button
            onClick={() => {
              setOpen(false)
              setProfile(true)
            }}
          >
            个人基本信息
          </button>
          <button
            onClick={() => {
              setOpen(false)
              setParks(true)
            }}
          >
            我的园区信息
          </button>
          <button
            onClick={() => {
              setOpen(false)
              navigate({ name: 'parkAdmin' })
            }}
          >
            园区管理入口
          </button>
          <button
            onClick={() => {
              setOpen(false)
              navigate({ name: 'login' })
            }}
          >
            退出登录
          </button>
        </div>
      )}
      {profile && <ProfileModal onClose={() => setProfile(false)} />}
      {parks && <ParkInfoModal onClose={() => setParks(false)} />}
    </div>
  )
}

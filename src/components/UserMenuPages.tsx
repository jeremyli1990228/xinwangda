import { useState } from 'react'
import { X, Eye, EyeOff, Home, User, Lock, Mail, RefreshCw } from 'lucide-react'
import { useUi } from '../ui/UiProvider'
import './UserMenuPages.css'

/* ========================================================= 个人基本信息 */
export function ProfileModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="um-mask" onClick={onClose}>
      <div className="um-modal um-modal--profile" onClick={(e) => e.stopPropagation()}>
        <header className="um-modal__head">
          <h3>个人信息</h3>
          <button className="um-modal__close" onClick={onClose} aria-label="关闭"><X size={18} /></button>
        </header>
        <div className="um-form">
          <label className="um-field">
            <span className="um-field__label"><em>*</em>姓名</span>
            <input className="um-input" disabled value="蒙文宝" />
          </label>
          <label className="um-field">
            <span className="um-field__label">员工编号</span>
            <input className="um-input" disabled value="G250220202" />
          </label>
          <div className="um-field">
            <span className="um-field__label">性别</span>
            <div className="um-radio">
              <span><i className="um-radio__dot" />男</span>
              <span><i className="um-radio__dot is-on" />女</span>
            </div>
          </div>
          <label className="um-field">
            <span className="um-field__label">所属组织结构</span>
            <input className="um-input" disabled value="信息中心" />
          </label>
          <label className="um-field">
            <span className="um-field__label">手机号码</span>
            <input className="um-input" disabled value="18682257639" />
          </label>
          <label className="um-field">
            <span className="um-field__label">办公电话</span>
            <input className="um-input" disabled value="" />
          </label>
          <label className="um-field um-field--wide">
            <span className="um-field__label">电子邮箱</span>
            <input className="um-input" disabled value="mengwenbao@dianliantech.com" />
          </label>
        </div>
      </div>
    </div>
  )
}

/* ========================================================= 我的园区信息 */
type Park = { name: string; desc: string; address: string }

const parks: Park[] = [
  { name: '总部智慧园区', desc: '南员更多例小可得难严各广百科风素。又则三广多指识问完处思然大。因月部走系期厂无下始知在被车亲极。', address: '中国-广东省-深圳市-安区石岩街道石龙社区颐和路33' },
  { name: '光明园区', desc: '描述', address: '中国-四川省-成都市-郫都区高新大道2号' },
  { name: '枣庄园区', desc: '动力、消费类、储能电池生产', address: '中国-广东省-深圳市-丰南区黑沿子镇' },
  { name: '测试园区', desc: '11', address: '中国-天津市-天津市-瓦达呱查' },
  { name: '正豪园区', desc: '', address: '中国-广东省-惠州市-广东省惠州市' },
  { name: '南京园区', desc: '', address: '中国-江苏省-南京市-南京' },
  { name: '南昌园区', desc: '', address: '中国-江西省-南昌市-南昌' },
  { name: '燕罗园区', desc: '', address: '中国-广东省-深圳市-深圳市' },
  { name: '博罗园区', desc: '', address: '中国-广东省-深圳市-深圳市' },
  { name: '水田园区', desc: '', address: '中国-广东省-深圳市-深圳市' },
  { name: '兰溪园区', desc: '', address: '中国-浙江省-兰溪市-兰溪市' },
  { name: '龙昊园区', desc: '', address: '中国-广东省-惠州市-惠州市' },
  { name: '泰嘉乐园区', desc: '', address: '中国-广东省-深圳市-深圳市' },
  { name: '宜昌园区', desc: '', address: '中国-湖北省-宜昌市-宜昌市' },
  { name: '裕永兴园区', desc: '', address: '中国-广东省-深圳市-深圳市' },
  { name: '义乌园区', desc: '', address: '中国-浙江省-义乌市-义乌市' },
  { name: '德阳园区', desc: '', address: '中国-四川省-德阳市-德阳市' },
  { name: '越南园区', desc: '', address: '越南-河内市-河内市-北江' },
  { name: '印度', desc: '', address: '印度-新德里-新德里-诺伊达' },
  { name: '西丽园区', desc: '', address: '中国-广东省-深圳市-深圳市' },
  { name: '禹州园区', desc: '', address: '中国-河南省-禹州市-禹州' },
  { name: '茂名园区', desc: '', address: '中国-广东省-茂名市-茂名' },
  { name: '惠州锂威园区', desc: '', address: '中国-广东省-惠州市-惠州市' },
  { name: '赣州园区', desc: '', address: '中国-江西省-赣州市-赣州' },
  { name: '浙江锂威园区', desc: '', address: '中国-浙江省-兰溪市-兰溪市' },
  { name: '东莞锂威园区', desc: '', address: '中国-广东省-东莞市-东莞市' },
  { name: '浙江欣动园区', desc: '', address: '中国-浙江省-兰溪市-兰溪市' },
  { name: '锂威电子', desc: '', address: '中国-广东省-惠州市-惠州市' },
  { name: '浙江光膜小镇园区', desc: '', address: '中国-浙江省-兰溪市-兰溪市' },
  { name: '同富裕园区', desc: '', address: '中国-广东省-惠州市-惠州市' },
  { name: '智慧园区', desc: '', address: '中国-广东省-深圳市-深圳市' },
  { name: '总部石龙仔园区', desc: '', address: '中国-北京市-北京市-安区石岩街道石龙社区颐和路33' },
  { name: '测试后删除园区', desc: '', address: '中国-四川省-广元市-1' }
]

export function ParkInfoModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="um-mask" onClick={onClose}>
      <div className="um-modal um-modal--parks" onClick={(e) => e.stopPropagation()}>
        <header className="um-modal__head">
          <h3>园区信息</h3>
          <button className="um-modal__close" onClick={onClose} aria-label="关闭"><X size={18} /></button>
        </header>
        <div className="um-parks">
          {parks.map((p, i) => (
            <div className="um-park" key={p.name + i}>
              <img className={'um-park__thumb' + (i === 0 ? '' : ' um-park__thumb--logo')} src={i === 0 ? 'news-building.jpg' : 'logo-home17.png'} alt={p.name} />
              <div className="um-park__info">
                <b>{p.name}</b>
                <p>描述：{p.desc}</p>
                <p>地址：{p.address}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ========================================================= 园区管理入口 */
export function ParkAdminPage() {
  const { closeView } = useUi()
  return (
    <div className="pk">
      <header className="pk-head">
        <img className="pk-head__logo" src="logo-home17.png" alt="SUNWODA" />
        <b className="pk-head__title">智慧园区综合管理平台</b>
        <span className="pk-head__sep" />
        <button className="pk-head__home" onClick={closeView} title="首页"><Home size={18} /></button>
        <span className="pk-head__date">2026年12月13日　星期日　农历初五　蒙文宝</span>
      </header>
      <main className="pk-main">
        <nav className="pk-crumb">
          <a onClick={closeView}>首页</a>
          <span>/</span>
          <em>园区信息管理</em>
        </nav>
        <section className="pk-card">
          <div className="pk-grid">
            <label className="pk-field"><span>园区编号</span><input disabled value="ZGGDSZ001" /></label>
            <label className="pk-field"><span>园区名称</span><input disabled value="总部智慧园区" /></label>

            <div className="pk-field pk-field--logo">
              <span>园区Logo</span>
              <div className="pk-logo" />
            </div>
            <div className="pk-field">
              <span>园区所在国家和省市</span>
              <input disabled value="中国 / 广东省 / 深圳市" />
            </div>

            <label className="pk-field"><span>园区详细地址</span><input disabled value="安区石岩街道石龙社区颐和路33" /></label>
            <label className="pk-field"><span>园区面积</span><input disabled value="34234.00" /></label>

            <div className="pk-field pk-field--code">
              <span>统一园区编码</span>
              <div className="pk-radio">
                <span><i className="um-radio__dot is-on" />选择编码</span>
                <span><i className="um-radio__dot" />输入编码</span>
              </div>
              <div className="pk-select">SZ01(石龙仔园区)<i /></div>
            </div>
            <div className="pk-field pk-field--map">
              <span>园区坐标</span>
              <div className="pk-map">
                <img src={new URL('../assets/map-campus.jpg', import.meta.url).href} alt="园区坐标" />
                <em>© 2026 AutoNavi - GS(2025)5996号</em>
              </div>
            </div>

            <label className="pk-field"><span>经度</span><input disabled value="113.967564" /></label>
            <label className="pk-field"><span>纬度</span><input disabled value="22.700558" /></label>
            <label className="pk-field"><span>园区管理员</span><input disabled value="蒙文宝" /></label>
            <label className="pk-field"><span>管理员联系电话</span><input disabled value="18682257639" /></label>
            <label className="pk-field"><span>业务平台入口访问地址</span><input disabled value="http://10.0.202.126:8188/gateway" /></label>
            <label className="pk-field"><span>IOC平台入口访问地址</span><input disabled value="http://mxpni.do/dbtstykx" /></label>
            <label className="pk-field"><span>移动端应用入口访问地址</span><input disabled value="http://ovsckdv.gov/gicufwdv" /></label>
            <label className="pk-field"><span>IOT平台入口访问地址</span><input disabled value="http://popxzjewh.no/lajxthfx" /></label>
            <label className="pk-field pk-field--wide"><span>园区描述</span><textarea rows={4} disabled value="南员更多例小可得难严各广百科风素。又则三广多指识问完处思然大。因月部走系期厂无下始知在被车亲极。" /></label>
          </div>
        </section>
      </main>
    </div>
  )
}

/* ========================================================= 登录页 */
const captchaPool = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export function LoginPage() {
  const { closeView, notify } = useUi()
  const [account, setAccount] = useState('000000')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [captcha, setCaptcha] = useState('AJYB')
  const [showPwd, setShowPwd] = useState(false)

  const refresh = () => setCaptcha(Array.from({ length: 4 }, () => captchaPool[Math.floor(Math.random() * captchaPool.length)]).join(''))

  return (
    <div className="lg">
      <div className="lg-card">
        <img className="lg-logo" src="logo-home17.png" alt="SUNWODA" />
        <div className="lg-tab">账户密码登录</div>
        <label className="lg-input">
          <Home size={16} />
          <input value={account} onChange={(e) => setAccount(e.target.value)} placeholder="请输入园区" />
          <button className="lg-clear" onClick={() => setAccount('')}>×</button>
        </label>
        <label className="lg-input">
          <User size={16} />
          <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="请输入用户名" />
        </label>
        <label className="lg-input">
          <Lock size={16} />
          <input type={showPwd ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="请输入密码" />
          <button className="lg-eye" onClick={() => setShowPwd(!showPwd)}>{showPwd ? <EyeOff size={15} /> : <Eye size={15} />}</button>
        </label>
        <div className="lg-code">
          <label className="lg-input">
            <Mail size={16} />
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="请输入验证码" />
          </label>
          <button className="lg-captcha" onClick={refresh} title="点击刷新">
            {captcha.split('').map((c, i) => <i key={i}>{c}</i>)}
            <RefreshCw size={10} />
          </button>
        </div>
        <button className="lg-submit" onClick={() => { notify('登录成功'); closeView() }}>登 录</button>
      </div>
      <footer className="lg-foot">© 2026 欣旺达电子股份有限公司 粤ICP备09143564号 技术支持：创意信息</footer>
    </div>
  )
}

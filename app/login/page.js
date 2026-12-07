'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Shell from '@/components/flow/Shell';
import Field from '@/components/flow/Field';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Notice from '@/components/ui/Notice';
import { useCart } from '@/lib/cart';
import { demoAccount } from '@/lib/data';

// 對應流程圖「圖外功能_登入」：登入／註冊／驗證碼／忘記密碼／訪客／第三方
export default function LoginPage() {
  const cart = useCart();
  const router = useRouter();
  const [mode, setMode] = useState('login'); // login | register | verify | forgot | third
  const [f, setF] = useState({ email: '', password: '', code: '' });
  const [err, setErr] = useState('');
  const [info, setInfo] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const go = (m) => { setMode(m); setErr(''); setInfo(''); };
  const done = (user) => { cart.login(user); router.push('/'); };

  const submit = (e) => {
    e.preventDefault();
    setErr(''); setInfo('');
    if (mode === 'login') {
      if (f.email !== demoAccount.email) return setErr('不存在的帳號，請確認或前往註冊。');
      if (f.password !== demoAccount.password) return setErr('密碼不正確，可使用「忘記密碼」。');
      done({ email: f.email, name: '會員' });
    } else if (mode === 'register') {
      if (!/^\S+@\S+\.\S+$/.test(f.email) || f.password.length < 4) return setErr('請輸入有效郵箱與至少 4 碼密碼。');
      if (f.email === demoAccount.email) return setErr('該郵箱已註冊過。');
      setInfo(`驗證碼已寄至 ${f.email}（示範驗證碼：${demoAccount.verifyCode}）`);
      setMode('verify');
    } else if (mode === 'verify') {
      if (f.code !== demoAccount.verifyCode) return setErr('驗證碼不正確，請重新輸入或重新傳送。');
      done({ email: f.email, name: '新會員' });
    } else if (mode === 'forgot') {
      if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('請輸入有效郵箱。');
      setInfo('已傳送一次性臨時密碼至你的郵箱，請用臨時密碼登入。');
    }
  };

  const titles = { login: '會員登入', register: '建立帳號', verify: '輸入驗證碼', forgot: '忘記密碼', third: '選擇登入方式' };

  return (
    <Shell breadcrumb="首頁  /  登入 / 註冊" title={titles[mode]} subtitle="登入後可保存配置、使用折價券並查詢訂單。">
      <div className="mx-auto max-w-[480px]">
        <Card className="p-6 sm:p-8">
          {mode === 'third' ? (
            <div className="space-y-4">
              {['Google', 'LINE', 'Apple'].map((p) => (
                <Button key={p} variant="outline" block onClick={() => done({ email: `${p.toLowerCase()}@example.com`, name: p })}>
                  使用 {p} 登入
                </Button>
              ))}
              <Button variant="subtle" block onClick={() => go('login')}>返回登入</Button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4" noValidate>
              {mode !== 'verify' && <Field label="郵箱 / 帳號" type="email" value={f.email} onChange={set('email')} placeholder="demo@coolpc.tw" />}
              {(mode === 'login' || mode === 'register') && (
                <Field label="密碼" type="password" value={f.password} onChange={set('password')} placeholder="示範密碼 1234" />
              )}
              {mode === 'verify' && <Field label="驗證碼" value={f.code} onChange={set('code')} placeholder="6 碼數字" inputMode="numeric" />}
              {err && <Notice tone="warning" title={err} />}
              {info && <Notice tone="success" title={info} />}
              <Button type="submit" block>
                {{ login: '登入', register: '寄送驗證碼', verify: '驗證並建立帳號', forgot: '傳送臨時密碼' }[mode]}
              </Button>
              {mode === 'verify' && (
                <Button variant="outline" block onClick={() => setInfo(`已重新傳送驗證碼（示範：${demoAccount.verifyCode}）`)}>
                  重新傳送驗證碼
                </Button>
              )}
            </form>
          )}

          {mode === 'login' && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-body text-brand">
              <button onClick={() => go('forgot')}>忘記密碼</button>
              <button onClick={() => go('register')}>建立帳號</button>
              <button onClick={() => go('third')}>第三方登入</button>
              <button onClick={() => done({ email: '', name: '訪客' })}>訪客繼續</button>
            </div>
          )}
          {mode !== 'login' && mode !== 'third' && (
            <button className="mt-6 text-body text-brand" onClick={() => go('login')}>← 返回登入</button>
          )}
        </Card>
      </div>
    </Shell>
  );
}

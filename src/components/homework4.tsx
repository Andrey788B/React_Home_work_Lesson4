import { Signin } from './Signin';
import { Signup } from './Signup';
import '../index.css';

export default function HWL_4() {
  const handleSignin = (data: any) => {
    console.log('Signin data:', data);
  };

  const handleSignup = (data: any) => {
    console.log('Signup data:', data);
  };

  return (
  <div className="AuthGrid">
    <section className="Card">
      <h2>Вход</h2>
      <Signin onSubmit={handleSignin} />
    </section>

    <section className="Card">
      <h2>Регистрация</h2>
      <Signup onSubmit={handleSignup} />
    </section>
  </div>
  );
}
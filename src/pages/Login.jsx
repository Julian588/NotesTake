import banner from "../assets/banner1.jpg";
import { PasswordIcon, UserIcon } from "../assets/icons";
import { Input } from "../components/Utilities";

function Login() {
  return (
    <main className="flex justify-center w-dvw h-dvh p-22 overflow-hidden bg-blue-400 ">
      <section className="flex h-full w-full rounded-4xl overflow-hidden bg-white">
        <div className="bg-gray-300 min-w-1/3 mask-r-linear-at-center mask-r-from-50% to-100%">
          <img src={banner} className="h-dvh" />
        </div>
        <div className="flex flex-col h-full w-full items-center justify-center ">
          <form
            action=""
            className="w-full flex flex-col justify-center items-center"
          >
            <h2 className="text-blue-400 font-bold font-heading text-5xl mb-12">
              Iniciar Sesión
            </h2>
            <div className="flex flex-col gap-4 w-2/3">
              <Input title={"Usuario"} icono={<UserIcon />} />
              <Input title={"Contraseña"} icono={<PasswordIcon />} />
              <div className="flex w-full justify-between items-center px-4">
                <div className="flex justify-center items-center gap-5 ">
                  <input type="checkbox" />
                  <label className="text-gray-400 font-text text-lg" >Recordar me</label>
                </div>
                <a href="" className="text-lg text-blue-400" >Olvidaste la Contraseña?</a>
              </div>
              <button className=" h-14 bg-blue-400 rounded-4xl mt-10 text-white font-heading font-bold text-2xl flex justify-center items-center hover:bg-blue-300 transition hover:scale-[1.02]">
                Iniciar Sesión
              </button>
              <div className="flex w-full justify-between items-center px-4">
              <a >Continuar sin iniciar sesión.</a>
              <a href="">Crear Cuenta</a>
              </div>
              
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Login;

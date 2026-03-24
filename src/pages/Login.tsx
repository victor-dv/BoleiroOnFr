import { useState, type FormEvent} from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";
import { Gavel } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { login, password });
      localStorage.setItem("token", data.token);
      navigate("");
    } catch {
      setError("Credenciais inválidas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div>
        <div>
          <div>
            <Gavel></Gavel>
          </div>
          <h1>BoleiroOn</h1>
          <p>Sistema de Gestão - Nexo</p>
        </div>
        <form onSubmit={handleSubmit} >
          <div>
            <label htmlFor="">Usuário</label>
            <input type="text" value={login} />
          </div>
          <div>
            <label htmlFor="">Senha</label>
            <input type="text" value={password} />
          </div>
          <button>Entrar</button>
        </form>
      </div>
    </div>
  );
}

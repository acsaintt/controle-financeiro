import { useEffect, useMemo, useState } from "react";
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from "recharts";

const CATEGORIAS = {
  Moradia: "#2f6f5e",
  Alimentação: "#d08a2e",
  Transporte: "#3b6ea5",
  Saúde: "#b5483f",
  Lazer: "#7a5ea8",
  Educação: "#4f9aa8",
  Outros: "#8a8a80",
};

const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const hoje = () => new Date().toISOString().slice(0, 10);
const mesDe = (d) => d.slice(0, 7);
const rotuloMes = (m) => {
  const [a, n] = m.split("-");
  return new Date(a, n - 1, 1).toLocaleDateString("pt-BR", { month: "short", year: "2-digit" });
};

function carregar() {
  try {
    return JSON.parse(localStorage.getItem("despesas")) || [];
  } catch {
    return [];
  }
}

export default function App() {
  const [despesas, setDespesas] = useState(carregar);
  const [form, setForm] = useState({ descricao: "", valor: "", categoria: "Alimentação", data: hoje() });
  const [mes, setMes] = useState("todos");

  useEffect(() => {
    try { localStorage.setItem("despesas", JSON.stringify(despesas)); } catch {}
  }, [despesas]);

  const meses = useMemo(
    () => [...new Set(despesas.map((d) => mesDe(d.data)))].sort().reverse(),
    [despesas]
  );

  const filtradas = useMemo(
    () => despesas.filter((d) => mes === "todos" || mesDe(d.data) === mes)
      .sort((a, b) => b.data.localeCompare(a.data)),
    [despesas, mes]
  );

  const total = filtradas.reduce((s, d) => s + d.valor, 0);

  const porCategoria = useMemo(() => {
    const m = {};
    filtradas.forEach((d) => (m[d.categoria] = (m[d.categoria] || 0) + d.valor));
    return Object.entries(m).map(([nome, valor]) => ({ nome, valor })).sort((a, b) => b.valor - a.valor);
  }, [filtradas]);

  const porMes = useMemo(() => {
    const m = {};
    despesas.forEach((d) => (m[mesDe(d.data)] = (m[mesDe(d.data)] || 0) + d.valor));
    return Object.keys(m).sort().map((k) => ({ mes: rotuloMes(k), valor: m[k] }));
  }, [despesas]);

  function adicionar(e) {
    e.preventDefault();
    const valor = parseFloat(String(form.valor).replace(",", "."));
    if (!form.descricao.trim() || !(valor > 0)) return;
    setDespesas([...despesas, { id: Date.now(), ...form, descricao: form.descricao.trim(), valor }]);
    setForm({ ...form, descricao: "", valor: "" });
  }

  const remover = (id) => setDespesas(despesas.filter((d) => d.id !== id));

  return (
    <main className="app">
      <header className="topo">
        <h1>Controle financeiro</h1>
        <select value={mes} onChange={(e) => setMes(e.target.value)} aria-label="Filtrar por mês">
          <option value="todos">Todos os meses</option>
          {meses.map((m) => <option key={m} value={m}>{rotuloMes(m)}</option>)}
        </select>
      </header>

      <section className="resumo">
        <div className="total">
          <span>Total gasto</span>
          <strong>{brl(total)}</strong>
        </div>
        <ul className="legenda">
          {porCategoria.slice(0, 4).map((c) => (
            <li key={c.nome}>
              <i style={{ background: CATEGORIAS[c.nome] }} />
              {c.nome} <b>{brl(c.valor)}</b>
            </li>
          ))}
          {!porCategoria.length && <li>Nenhuma despesa neste período.</li>}
        </ul>
      </section>

      <form className="form" onSubmit={adicionar}>
        <input placeholder="Descrição (ex.: Mercado)" value={form.descricao}
          onChange={(e) => setForm({ ...form, descricao: e.target.value })} aria-label="Descrição" />
        <input placeholder="Valor" inputMode="decimal" value={form.valor}
          onChange={(e) => setForm({ ...form, valor: e.target.value })} aria-label="Valor em reais" />
        <select value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })} aria-label="Categoria">
          {Object.keys(CATEGORIAS).map((c) => <option key={c}>{c}</option>)}
        </select>
        <input type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} aria-label="Data" />
        <button type="submit">Adicionar despesa</button>
      </form>

      <section className="graficos">
        <div className="painel">
          <h2>Gastos por categoria</h2>
          {porCategoria.length ? (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={porCategoria} dataKey="valor" nameKey="nome" innerRadius={60} outerRadius={100} paddingAngle={2}>
                  {porCategoria.map((c) => <Cell key={c.nome} fill={CATEGORIAS[c.nome]} />)}
                </Pie>
                <Tooltip formatter={(v) => brl(v)} />
              </PieChart>
            </ResponsiveContainer>
          ) : <p className="vazio">Adicione uma despesa para ver o gráfico.</p>}
        </div>
        <div className="painel">
          <h2>Evolução mensal</h2>
          {porMes.length ? (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={porMes}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--linha)" />
                <XAxis dataKey="mes" stroke="var(--suave)" />
                <YAxis stroke="var(--suave)" tickFormatter={(v) => `R$${v}`} width={64} />
                <Tooltip formatter={(v) => brl(v)} cursor={{ fill: "var(--linha)" }} />
                <Bar dataKey="valor" fill="var(--destaque)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p className="vazio">Sem dados mensais ainda.</p>}
        </div>
      </section>

      <section className="painel">
        <h2>Despesas</h2>
        {filtradas.length ? (
          <ul className="lista">
            {filtradas.map((d) => (
              <li key={d.id}>
                <i style={{ background: CATEGORIAS[d.categoria] }} />
                <div>
                  <span>{d.descricao}</span>
                  <small>{d.categoria} · {new Date(d.data + "T00:00").toLocaleDateString("pt-BR")}</small>
                </div>
                <b>{brl(d.valor)}</b>
                <button onClick={() => remover(d.id)} aria-label={`Remover ${d.descricao}`}>Remover</button>
              </li>
            ))}
          </ul>
        ) : <p className="vazio">Nenhuma despesa registrada.</p>}
      </section>
    </main>
  );
}

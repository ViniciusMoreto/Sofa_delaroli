import { useEffect, useMemo, useState } from "react";
import {
  Link,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";
import { categories, Product, products, reviews } from "./data";

const WA = "5515997763081";
const money = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

type CartItem = Product & { quantity: number; color: string; size: string };

function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("delaroli-cart") || "[]");
    } catch {
      return [];
    }
  });
  const [menu, setMenu] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(
    () => localStorage.setItem("delaroli-cart", JSON.stringify(cart)),
    [cart],
  );

  const add = (
    product: Product,
    color = product.colors[0],
    size = product.sizes[0],
  ) => {
    setCart((prev) => {
      const found = prev.find(
        (i) => i.id === product.id && i.color === color && i.size === size,
      );
      if (found)
        return prev.map((i) =>
          i === found ? { ...i, quantity: i.quantity + 1 } : i,
        );
      return [...prev, { ...product, quantity: 1, color, size }];
    });
    setCartOpen(true);
  };
  const update = (index: number, delta: number) => {
    setCart((prev) =>
      prev.map((x, i) =>
        i === index ? { ...x, quantity: Math.max(1, x.quantity + delta) } : x,
      ),
    );
  };
  const remove = (index: number) =>
    setCart((prev) => prev.filter((_, i) => i !== index));
  const total = cart.reduce((s, x) => s + x.price * x.quantity, 0);
  const count = cart.reduce((s, x) => s + x.quantity, 0);

  const whatsapp = (message: string) =>
    window.open(
      `https://wa.me/${WA}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  const checkout = () => {
    const lines = cart
      .map(
        (x) =>
          `${x.quantity}x ${x.name}\nCor: ${x.color}\nMedida: ${x.size}\nValor: ${money(x.price * x.quantity)}`,
      )
      .join("\n\n");
    whatsapp(
      `Olá, Sofás Delaroli!\n\nVim pelo site e gostaria de saber mais sobre meu pedido:\n\n${lines}\n\nTotal: ${money(total)}\n\nGostaria de confirmar disponibilidade, entrega e formas de pagamento.`,
    );
  };

  return (
    <div className="app">
      <Header
        count={count}
        onCart={() => setCartOpen(true)}
        onMenu={() => setMenu(!menu)}
        onSearch={() => setSearchOpen(true)}
      />
      {menu && <MobileMenu close={() => setMenu(false)} />}
      {searchOpen && <SearchOverlay close={() => setSearchOpen(false)} />}
      <Routes>
        <Route path="/" element={<Home add={add} />} />
        <Route path="/sofas" element={<Catalog add={add} />} />
        <Route path="/sofas/:id" element={<ProductPage add={add} />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/contato" element={<Contact />} />
        <Route
          path="/carrinho"
          element={
            <CartPage
              cart={cart}
              update={update}
              remove={remove}
              total={total}
              checkout={checkout}
            />
          }
        />
      </Routes>
      <Footer />
      <a
        className="floating-wa"
        href={`https://wa.me/${WA}?text=${encodeURIComponent("Olá! Vim pelo site da Sofás Delaroli e gostaria de conhecer os sofás disponíveis.")}`}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={22} />
        <span>Fale conosco</span>
      </a>
      <CartDrawer
        open={cartOpen}
        close={() => setCartOpen(false)}
        cart={cart}
        update={update}
        remove={remove}
        total={total}
        checkout={checkout}
      />
    </div>
  );
}

function Header({
  count,
  onCart,
  onMenu,
  onSearch,
}: {
  count: number;
  onCart: () => void;
  onMenu: () => void;
  onSearch: () => void;
}) {
  return (
    <header className="header">
      <div className="announcement">
        Atendimento personalizado · Tatuí, SP ·{" "}
        <a href="https://wa.me/5515997763081" target="_blank" rel="noreferrer">
          Fale conosco pelo WhatsApp
        </a>
      </div>
      <div className="nav wrap">
        <button
          className="mobile-icon"
          onClick={onMenu}
          aria-label="Abrir menu"
        >
          <Menu />
        </button>
        <Link to="/" className="logo" aria-label="Sofás Delaroli">
          <span>SOFÁS</span>
          <strong>DELAROLI</strong>
        </Link>
        <nav>
          <Link to="/">Início</Link>
          <Link to="/sofas">Sofás</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/contato">Contato</Link>
        </nav>
        <div className="nav-actions">
          <button onClick={onSearch} aria-label="Buscar">
            <Search size={20} />
          </button>
          <button
            onClick={onCart}
            className="cart-button"
            aria-label="Carrinho"
          >
            <ShoppingBag size={20} />
            <b>{count}</b>
          </button>
          <a
            className="nav-wa"
            href="https://wa.me/5515997763081"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ close }: { close: () => void }) {
  return (
    <div className="mobile-menu">
      <div className="mobile-menu-inner">
        <button onClick={close}>
          <X />
        </button>
        <Link onClick={close} to="/">
          Início
        </Link>
        <Link onClick={close} to="/sofas">
          Sofás
        </Link>
        <Link onClick={close} to="/sobre">
          Sobre
        </Link>
        <Link onClick={close} to="/contato">
          Contato
        </Link>
      </div>
    </div>
  );
}

function SearchOverlay({ close }: { close: () => void }) {
  const [q, setQ] = useState("");
  const results = products.filter((p) =>
    (p.name + " " + p.category).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div className="overlay">
      <div className="search-panel">
        <button className="close" onClick={close}>
          <X />
        </button>
        <span>BUSCAR</span>
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ex.: retrátil, canto, Lisboa..."
        />
        {q && (
          <div className="search-results">
            {results.map((p) => (
              <Link key={p.id} onClick={close} to={`/sofas/${p.id}`}>
                <img src={p.images[0]} />
                <div>
                  <strong>{p.name}</strong>
                  <small>
                    {p.category} · {money(p.price)}
                  </small>
                </div>
                <ArrowRight />
              </Link>
            ))}
            {!results.length && <p>Nenhum produto encontrado.</p>}
          </div>
        )}
      </div>
    </div>
  );
}

function Home({ add }: { add: (p: Product) => void }) {
  return (
    <>
      <section className="hero">
        <div className="hero-image"></div>
        <div className="hero-content wrap">
          <span className="eyebrow light">SOFÁS DELAROLI · TATUÍ</span>
          <h1>
            Conforto que
            <br />
            <em>transforma</em> o ambiente.
          </h1>
          <p>
            Encontre o sofá ideal para sua casa, com conforto, qualidade e
            atendimento personalizado.
          </p>
          <div className="hero-actions">
            <Link className="btn light-btn" to="/sofas">
              Explorar sofás <ArrowRight />
            </Link>
            <a
              className="text-link"
              href="https://wa.me/5515997763081"
              target="_blank"
              rel="noreferrer"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
        <div className="hero-note">CONFORTO · QUALIDADE · EXPERIÊNCIA</div>
      </section>

      <section className="category-section wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">EXPLORE</span>
            <h2>
              Encontre o sofá ideal
              <br />
              <em>para o seu espaço.</em>
            </h2>
          </div>
          <Link className="under-link" to="/sofas">
            Ver catálogo completo <ArrowRight />
          </Link>
        </div>
        <div className="category-grid">
          {categories.slice(1).map((c) => (
            <Link
              to={`/sofas?category=${encodeURIComponent(c.name)}`}
              className="category-card"
              key={c.name}
            >
              <img src={c.image} />
              <div>
                <span>{c.name}</span>
                <ArrowRight />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="featured">
        <div className="wrap">
          <div className="section-head light-head">
            <div>
              <span className="eyebrow">SELEÇÃO DELAROLI</span>
              <h2>
                Peças que convidam
                <br />
                <em>a ficar.</em>
              </h2>
            </div>
            <Link className="under-link light-under" to="/sofas">
              Ver todos <ArrowRight />
            </Link>
          </div>
          <div className="product-grid">
            {products.slice(0, 3).map((p) => (
              <ProductCard key={p.id} product={p} add={add} />
            ))}
          </div>
        </div>
      </section>

      <section className="editorial wrap">
        <div className="editorial-image">
          <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=90" />
        </div>
        <div className="editorial-copy">
          <span className="eyebrow">SEU SOFÁ. SEU AMBIENTE.</span>
          <h2>Um espaço bonito começa com a peça certa.</h2>
          <p>
            Do primeiro olhar ao momento de relaxar, o sofá ocupa um lugar
            central na casa. Encontre proporções, texturas e formas que façam
            sentido para o seu ambiente.
          </p>
          <Link className="btn dark-btn" to="/sofas">
            Descobrir modelos <ArrowRight />
          </Link>
        </div>
      </section>

      <section className="benefits wrap">
        <div className="benefit-intro">
          <span className="eyebrow">DELAROLI</span>
          <h2>
            Escolha com
            <br />
            <em>tranquilidade.</em>
          </h2>
        </div>
        {[
          [
            "01",
            "Qualidade",
            "Produtos selecionados para proporcionar conforto e durabilidade.",
          ],
          [
            "02",
            "Variedade",
            "Modelos, estilos e tamanhos para diferentes ambientes.",
          ],
          [
            "03",
            "Atendimento",
            "Uma experiência próxima e personalizada em Tatuí.",
          ],
          [
            "04",
            "Experiência",
            "Uma loja física preparada para ajudar você a escolher.",
          ],
        ].map(([n, t, d]) => (
          <div className="benefit" key={n}>
            <span>{n}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </section>

      <Reviews />
      <Visit />
    </>
  );
}

function ProductCard({
  product,
  add,
}: {
  product: Product;
  add: (p: Product) => void;
}) {
  return (
    <article className="product-card">
      <Link to={`/sofas/${product.id}`} className="product-img">
        <img src={product.images[0]} />
        <span>{product.oldPrice ? "Destaque" : ""}</span>
        <button
          onClick={(e) => {
            e.preventDefault();
            add(product);
          }}
          aria-label={`Adicionar ${product.name}`}
        >
          <Plus />
        </button>
      </Link>
      <div className="product-info">
        <div>
          <span>{product.category}</span>
          <Link to={`/sofas/${product.id}`}>
            <h3>{product.name}</h3>
          </Link>
        </div>
        <div className="price">
          {product.oldPrice && <del>{money(product.oldPrice)}</del>}
          <strong>{money(product.price)}</strong>
        </div>
      </div>
    </article>
  );
}

function Catalog({ add }: { add: (p: Product) => void }) {
  const params = new URLSearchParams(useLocation().search);
  const initial = params.get("category") || "Todos";
  const [cat, setCat] = useState(initial);
  const [q, setQ] = useState("");
  const filtered = products.filter(
    (p) =>
      (cat === "Todos" || p.category === cat) &&
      `${p.name} ${p.category}`.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <main className="catalog wrap">
      <div className="page-intro">
        <span className="eyebrow">COLEÇÃO DELAROLI</span>
        <h1>
          Sofás que fazem
          <br />
          <em>sentido para você.</em>
        </h1>
        <p>
          Explore nossa seleção e encontre o modelo que combina com seu espaço.
        </p>
      </div>
      <div className="catalog-tools">
        <div className="pills">
          {categories.map((c) => (
            <button
              className={cat === c.name ? "active" : ""}
              onClick={() => setCat(c.name)}
              key={c.name}
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="catalog-search">
          <Search size={18} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar sofá..."
          />
        </div>
      </div>
      <div className="catalog-count">{filtered.length} modelos encontrados</div>
      <div className="product-grid catalog-grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} add={add} />
        ))}
      </div>
      {!filtered.length && (
        <div className="empty">
          Nenhum modelo encontrado. Tente outra busca.
        </div>
      )}
    </main>
  );
}

function ProductPage({
  add,
}: {
  add: (p: Product, color?: string, size?: string) => void;
}) {
  const { id } = useParams();
  const p = products.find((x) => x.id === id);
  const [image, setImage] = useState(0);
  const [color, setColor] = useState(p?.colors[0] || "");
  const [size, setSize] = useState(p?.sizes[0] || "");
  if (!p)
    return (
      <main className="not-found wrap">
        <h1>Produto não encontrado.</h1>
        <Link className="btn dark-btn" to="/sofas">
          Voltar ao catálogo
        </Link>
      </main>
    );
  const msg = `Olá! Vim pelo site da Sofás Delaroli e tenho interesse no ${p.name}. Cor: ${color}. Medida: ${size}. Gostaria de saber mais informações.`;
  return (
    <main className="product-page wrap">
      <div className="breadcrumbs">
        <Link to="/">Início</Link>
        <ChevronRight /> <Link to="/sofas">Sofás</Link>
        <ChevronRight /> <span>{p.name}</span>
      </div>
      <div className="product-detail">
        <div className="gallery">
          <div className="main-photo">
            <img src={p.images[image]} />
          </div>
          <div className="thumbs">
            {p.images.map((im, i) => (
              <button
                className={i === image ? "active" : ""}
                onClick={() => setImage(i)}
                key={im}
              >
                <img src={im} />
              </button>
            ))}
          </div>
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{p.category}</span>
          <h1>{p.name}</h1>
          <p className="detail-description">{p.description}</p>
          <div className="detail-price">
            {p.oldPrice && <del>{money(p.oldPrice)}</del>}
            <strong>{money(p.price)}</strong>
            <small>Consulte condições e disponibilidade pelo WhatsApp.</small>
          </div>
          <div className="option">
            <label>
              Cor <b>{color}</b>
            </label>
            <div className="swatches">
              {p.colors.map((c) => (
                <button
                  className={c === color ? "selected" : ""}
                  onClick={() => setColor(c)}
                  key={c}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="option">
            <label>
              Medida <b>{size}</b>
            </label>
            <div className="sizes">
              {p.sizes.map((s) => (
                <button
                  className={s === size ? "selected" : ""}
                  onClick={() => setSize(s)}
                  key={s}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <button
            className="btn dark-btn full"
            onClick={() => add(p, color, size)}
          >
            Adicionar ao carrinho <ShoppingBag />
          </button>
          <a
            className="outline-btn full"
            href={`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle /> Tirar dúvidas pelo WhatsApp
          </a>
          <ul className="feature-list">
            {p.features.map((f) => (
              <li key={f}>
                <Check size={17} />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}

function Reviews() {
  return (
    <section className="reviews wrap">
      <div className="review-intro">
        <span className="eyebrow">PROVA SOCIAL</span>
        <div className="rating">
          <strong>4,4</strong>
          <div>
            <div className="stars">★★★★★</div>
            <span>72 avaliações no Google</span>
          </div>
        </div>
        <h2>
          Quem compra,
          <br />
          <em>recomenda.</em>
        </h2>
      </div>
      <div className="review-list">
        {reviews.slice(0, 3).map(([n, t]) => (
          <blockquote key={n}>
            <div className="stars">★★★★★</div>
            <p>“{t}”</p>
            <cite>{n}</cite>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section className="visit">
      <div className="visit-image"></div>
      <div className="visit-copy wrap">
        <span className="eyebrow light">TATUÍ · SÃO PAULO</span>
        <h2>
          Venha conhecer
          <br />
          <em>a Delaroli.</em>
        </h2>
        <p>R. Cel. Guilherme, 55 · Centro · Tatuí - SP</p>
        <div>
          <a
            className="btn light-btn"
            href="https://www.google.com/maps/search/?api=1&query=R.%20Cel.%20Guilherme%2C%2055%20Tatu%C3%AD%20SP"
            target="_blank"
            rel="noreferrer"
          >
            Como chegar <MapPin />
          </a>
          <a
            className="text-link"
            href="https://wa.me/5515997763081"
            target="_blank"
            rel="noreferrer"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="sobre">
      <div className="about-container">
        <div className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90"
            alt="Ambiente elegante com sofá e decoração contemporânea"
          />

          <div className="about-image-label">
            <span>SOFÁS DELAROLI</span>
            <span>DESDE SEMPRE, FEITA PARA SUA CASA</span>
          </div>

          <div className="about-floating-card">
            <strong>Conforto</strong>
            <span>em cada detalhe.</span>
          </div>
        </div>

        <div className="about-content">
          <span className="about-eyebrow">
            <i></i> NOSSA HISTÓRIA
          </span>

          <h2>
            Mais do que sofás.
            <em> Fazemos parte dos seus momentos.</em>
          </h2>

          <p className="about-lead">
            Acreditamos que uma casa se transforma quando cada detalhe transmite
            conforto, personalidade e acolhimento.
          </p>

          <p className="about-description">
            Na Sofás Delaroli, cada escolha é pensada para ajudar você a
            encontrar o sofá ideal para seu espaço. Trabalhamos com variedade de
            modelos, qualidade e atendimento próximo, porque sabemos que
            escolher um sofá é escolher onde muitos momentos especiais vão
            acontecer.
          </p>

          <div className="about-values">
            <div>
              <span>01</span>
              <strong>Qualidade</strong>
              <small>Produtos selecionados para sua casa.</small>
            </div>

            <div>
              <span>02</span>
              <strong>Atendimento</strong>
              <small>Atenção em cada etapa da sua escolha.</small>
            </div>

            <div>
              <span>03</span>
              <strong>Compromisso</strong>
              <small>Do primeiro contato até a entrega.</small>
            </div>
          </div>

          <a
            href="https://wa.me/5515997763081"
            target="_blank"
            rel="noreferrer"
            className="about-cta"
          >
            Conheça nossa loja <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <main className="contact wrap">
      <div>
        <span className="eyebrow">CONTATO</span>
        <h1>
          Vamos encontrar
          <br />
          <em>seu próximo sofá.</em>
        </h1>
        <p>
          Fale com a Sofás Delaroli e tire suas dúvidas sobre modelos,
          disponibilidade, entrega e condições.
        </p>
        <a
          className="btn dark-btn"
          href="https://wa.me/5515997763081"
          target="_blank"
          rel="noreferrer"
        >
          Conversar pelo WhatsApp <MessageCircle />
        </a>
      </div>
      <div className="contact-card">
        <div>
          <MapPin />
          <span>ENDEREÇO</span>
          <p>
            R. Cel. Guilherme, 55
            <br />
            Centro, Tatuí - SP
            <br />
            18275-130
          </p>
        </div>
        <div>
          <MessageCircle />
          <span>WHATSAPP</span>
          <p>(15) 99776-3081</p>
        </div>
        <div>
          <Star />
          <span>AVALIAÇÃO</span>
          <p>4,4 estrelas · 72 avaliações</p>
        </div>
      </div>
    </main>
  );
}

function CartPage({
  cart,
  update,
  remove,
  total,
  checkout,
}: {
  cart: CartItem[];
  update: (i: number, d: number) => void;
  remove: (i: number) => void;
  total: number;
  checkout: () => void;
}) {
  return (
    <main className="cart-page wrap">
      <span className="eyebrow">SEU PEDIDO</span>
      <h1>Carrinho</h1>
      {!cart.length ? (
        <div className="empty-cart">
          <ShoppingBag size={48} />
          <h2>Seu carrinho está vazio.</h2>
          <p>Explore os modelos e monte seu pedido.</p>
          <Link className="btn dark-btn" to="/sofas">
            Explorar sofás <ArrowRight />
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div>
            {cart.map((x, i) => (
              <CartRow
                key={`${x.id}-${x.color}-${x.size}`}
                item={x}
                update={(d) => update(i, d)}
                remove={() => remove(i)}
              />
            ))}
          </div>
          <OrderSummary total={total} checkout={checkout} />
        </div>
      )}
    </main>
  );
}

function CartRow({
  item,
  update,
  remove,
}: {
  item: CartItem;
  update: (d: number) => void;
  remove: () => void;
}) {
  return (
    <div className="cart-row">
      <img src={item.images[0]} />
      <div className="cart-product">
        <span>{item.category}</span>
        <h3>{item.name}</h3>
        <p>
          Cor: {item.color} · Medida: {item.size}
        </p>
      </div>
      <div className="qty">
        <button onClick={() => update(-1)}>
          <Minus />
        </button>
        <b>{item.quantity}</b>
        <button onClick={() => update(1)}>
          <Plus />
        </button>
      </div>
      <strong>{money(item.price * item.quantity)}</strong>
      <button className="remove" onClick={remove}>
        <X />
      </button>
    </div>
  );
}

function OrderSummary({
  total,
  checkout,
}: {
  total: number;
  checkout: () => void;
}) {
  return (
    <aside className="summary">
      <span>RESUMO</span>
      <div>
        <p>Subtotal</p>
        <strong>{money(total)}</strong>
      </div>
      <small>
        Pagamento e condições são tratados diretamente com a equipe da Delaroli.
      </small>
      <button className="btn dark-btn full" onClick={checkout}>
        Finalizar pelo WhatsApp <MessageCircle />
      </button>
    </aside>
  );
}

function CartDrawer({
  open,
  close,
  cart,
  update,
  remove,
  total,
  checkout,
}: {
  open: boolean;
  close: () => void;
  cart: CartItem[];
  update: (i: number, d: number) => void;
  remove: (i: number) => void;
  total: number;
  checkout: () => void;
}) {
  if (!open) return null;
  return (
    <div className="drawer-backdrop" onClick={close}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <span>SEU PEDIDO</span>
            <h2>Carrinho</h2>
          </div>
          <button onClick={close}>
            <X />
          </button>
        </div>
        <div className="drawer-body">
          {cart.length ? (
            cart.map((x, i) => (
              <div className="mini-row" key={`${x.id}-${x.color}-${x.size}`}>
                <img src={x.images[0]} />
                <div>
                  <span>{x.category}</span>
                  <h3>{x.name}</h3>
                  <p>
                    {x.color} · {x.size}
                  </p>
                  <div className="mini-bottom">
                    <div className="qty">
                      <button onClick={() => update(i, -1)}>
                        <Minus />
                      </button>
                      <b>{x.quantity}</b>
                      <button onClick={() => update(i, 1)}>
                        <Plus />
                      </button>
                    </div>
                    <strong>{money(x.price * x.quantity)}</strong>
                  </div>
                </div>
                <button className="remove" onClick={() => remove(i)}>
                  <X />
                </button>
              </div>
            ))
          ) : (
            <div className="drawer-empty">
              <ShoppingBag />
              <p>Seu carrinho está vazio.</p>
              <Link onClick={close} to="/sofas" className="btn dark-btn">
                Explorar sofás
              </Link>
            </div>
          )}
        </div>
        {cart.length > 0 && (
          <div className="drawer-foot">
            <div>
              <span>Total</span>
              <strong>{money(total)}</strong>
            </div>
            <button className="btn dark-btn full" onClick={checkout}>
              Finalizar pelo WhatsApp <MessageCircle />
            </button>
            <Link onClick={close} to="/carrinho" className="view-cart">
              Ver carrinho completo
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <Link to="/" className="logo footer-logo">
            <span>SOFÁS</span>
            <strong>DELAROLI</strong>
          </Link>
          <p>Conforto que transforma o ambiente.</p>
        </div>
        <div>
          <span>EXPLORAR</span>
          <Link to="/sofas">Sofás</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/contato">Contato</Link>
        </div>
        <div>
          <span>CONTATO</span>
          <p>
            R. Cel. Guilherme, 55
            <br />
            Centro · Tatuí - SP
          </p>
          <a
            href="https://wa.me/5515997763081"
            target="_blank"
            rel="noreferrer"
          >
            (15) 99776-3081
          </a>
        </div>
        <div>
          <span>REDES</span>
          <a href="#" onClick={(e) => e.preventDefault()}>
            <Instagram /> Instagram
          </a>
        </div>
      </div>
      <div className="footer-bottom wrap">
        <span>© {new Date().getFullYear()} Sofás Delaroli</span>
        <span>Desenvolvido com cuidado.</span>
      </div>
    </footer>
  );
}

export default App;

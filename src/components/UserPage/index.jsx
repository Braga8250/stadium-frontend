import { useState, useEffect } from "react"; // ← NOVO: useEffect
import {
  Row,
  Container,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
} from "reactstrap";
import { Tickets } from "./components/Tickets";
import { Perfil } from "./components/Perfil";
import { Member } from "./components/Member";
import styles from "./styles.module.scss";
import { useGetPerfil } from "../../hooks/useGetPerfil";
import { getPerfil } from "../../services/api/perfil";
// ↓ NOVO
import {
  socketAddListener,
  socketRemoveListener,
  initSocket,
} from "../../socket/socket";
import { toast } from "react-toastify";

// ↓ NOVO: opções comuns às duas notificações
const toastOptions = {
  position: "bottom-right",
  autoClose: 5000,
  hideProgressBar: false,
  closeOnClick: false,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
  theme: "dark",
};

const UserPage = () => {
  const [activePage, setActivePage] = useState("1");
  const { isError, isLoading, user } = useGetPerfil(getPerfil);

  // ↓ NOVO: mostra a notificação no ecrã
  const newNotification = (data) => {
    if (data.key === "Game") {
      toast.warn(data.message, toastOptions);
    } else {
      toast.info(data.message, toastOptions);
    }
  };

  // ↓ NOVO: liga a socket e fica a ouvir o evento do backend
  useEffect(() => {
    initSocket();

    const handleNotification = (data) => {
      newNotification(data);
    };

    socketAddListener("admin_notifications", handleNotification);

    return () => {
      socketRemoveListener("admin_notifications", handleNotification);
    };
  }, []);

  const navItems = [
    { id: "1", title: "Perfil" },
    { id: "2", title: "Tickets" },
    { id: "3", title: "Member" },
  ];

  const items = [
    { id: "1", children: <Perfil user={user.data} /> },
    { id: "2", children: <Tickets /> },
    { id: "3", children: <Member user={user.data} /> },
  ];

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Erro ao carregar o perfil</div>;

  return (
    <Container className={styles.container}>
      <h1>User {user.data.name}</h1>
      <Row className={styles.row}>
        <Nav tabs>
          {navItems.map((item) => (
            <NavItem key={item.id}>
              <NavLink
                active={item.id === activePage}
                onClick={() => setActivePage(item.id)}
                style={{ cursor: "pointer" }}
              >
                {item.title}
              </NavLink>
            </NavItem>
          ))}
        </Nav>
        <TabContent activeTab={activePage}>
          {items.map((item) => (
            <TabPane key={item.id} tabId={item.id}>
              {item.children}
            </TabPane>
          ))}
        </TabContent>
      </Row>
    </Container>
  );
};

export default UserPage;

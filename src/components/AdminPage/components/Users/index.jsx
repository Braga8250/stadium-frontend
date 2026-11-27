import { useContext, useEffect } from "react";
import { Container, Row, Col } from "reactstrap";
import { useForm } from "react-hook-form";
import Table from "../../../Table";
import styles from "./styles.module.scss";
import { useGetData } from "../../hooks/useGetData";
import { usePostData } from "../../hooks/usePostData";
import { getUsers, createUser } from "../../../../services/api/users";
import { UsersContext } from "../../../../contexts/UsersProvider";
import { TabContext } from "../../contexts";

const Users = () => {
  const { register, handleSubmit, reset } = useForm();
  const { setUsers } = useContext(UsersContext);
  const { setClicksCount, countClicks } = useContext(TabContext);

  const { isError, isLoading, data, load } = useGetData(getUsers, 0, 0);
  const { isLoading: isLoadingPost, addData } = usePostData(createUser);

  useEffect(() => {
    if (data?.data) {
      setUsers(data.data);
    }
  }, [data, setUsers]);

  const addUser = (formData) => {
    const newData = {
      ...formData,
      role: { name: "user", scopes: "notMember" },
    };

    addData(newData).then(() => {
      reset();
      load(); // volta a carregar a lista de users
    });
  };

  const handleClick = () => {
    setClicksCount(countClicks + 1);
  };

  if (isLoading || isLoadingPost) {
    return <div>Is Loading</div>;
  }

  if (isError) {
    return <div>UPPSSSS</div>;
  }

  return (
    <Container>
      <Row>
        <Col className={styles.column}>
          <h3>Create User</h3>
          <div className={styles.container}>
            <form className={styles.form} onSubmit={handleSubmit(addUser)}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="name">
                  Name:
                </label>
                <input id="name" type="text" required {...register("name")} />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="password">
                  Password:
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  {...register("password")}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="email">
                  Email:
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  {...register("email")}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="age">
                  Age:
                </label>
                <input id="age" type="number" {...register("age")} />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="address">
                  Address:
                </label>
                <input id="address" required {...register("address")} />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="country">
                  Country:
                </label>
                <input id="country" required {...register("country")} />
              </div>
              <Row>
                <input className="submit" type="submit" />
              </Row>
            </form>
          </div>
        </Col>
        <Col>
          <Table
            columns={["name", "email", "age", "address", "country"]}
            rows={data}
          />
        </Col>
      </Row>

      <Row>
        <button onClick={handleClick}>N.º Clicks: {countClicks}</button>
      </Row>
    </Container>
  );
};

export default Users;

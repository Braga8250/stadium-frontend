import { Container, Row, Col } from "reactstrap";
import { useForm } from "react-hook-form";
import Table from "../../../Table";
import { useGetData } from "../../hooks/useGetData";
import { usePostData } from "../../hooks/usePostData";
import { getGames, createGame } from "../../../../services/api/games";
import { useContext, useEffect } from "react";
import { TabContext } from "../../contexts";

const Games = () => {
  const { register, handleSubmit } = useForm();
  const { isError, isLoading, data, load } = useGetData(getGames, 0, 0);
  const { isLoading: isLoadingPost, addData } = usePostData(createGame, load);
  const { setGamesCount } = useContext(TabContext);

  useEffect(() => {
    if (data?.data) {
      setGamesCount(data.data.length);
    }
  }, [data, setGamesCount]);

  if (isLoading) return <div>Is Loading</div>;
  if (isError) return <div>UPPSSSS</div>;

  return (
    <Container>
      <Row>
        <Col>
          <h3>Create Game</h3>
          {isLoadingPost ? (
            <div>Is Loading</div>
          ) : (
            <form onSubmit={handleSubmit(addData)}>
              <Row>
                <label htmlFor="name">Name</label>
                <input id="name" {...register("name")} />
              </Row>
              <Row>
                <label htmlFor="date">Date</label>
                <input
                  data-testid="date"
                  placeholder="date"
                  id="date"
                  type="date"
                  {...register("date")}
                />
              </Row>
              <Row>
                <label htmlFor="image">Image (URL)</label>
                <input id="image" {...register("image")} />
              </Row>
              <Row>
                <label htmlFor="home">Home team</label>
                <input id="home" {...register("team.home")} />
              </Row>
              <Row>
                <label htmlFor="visitor">Visitor team</label>
                <input id="visitor" {...register("team.visitor")} />
              </Row>
              <Row>
                <input
                  data-testid="submitButton"
                  className="submit"
                  type="submit"
                />
              </Row>
            </form>
          )}
        </Col>
        <Col>
          <Table
            columns={["date", "name", "image", "team.visitor", "team.home"]}
            rows={data}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default Games;

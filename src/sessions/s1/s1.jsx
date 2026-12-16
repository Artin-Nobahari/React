import Grid from "./grid";
import Card from "./card";
import data from "./data";

export default function S1() {
  return (
    <Grid cols={1} gap={4}>
      {data.map((elem, i) => {
        return (
          // <Card
          //   image={elem.image}
          //   title={elem.title}
          //   description={elem.description}
          //   key={i}
          // />
          <Card {...elem} key={i} />
        );
      })}
    </Grid>
  );
}

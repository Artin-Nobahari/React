import Card from "./card";
import data from "./data";
import Grid from "./grid";

export default function E1() {
  return (
    <>
      <Grid cols={1} gap={4}>
        {data.map((elem, i) => {
          return <Card {...elem} key={i} />;
        })}
      </Grid>
    </>
  );
}

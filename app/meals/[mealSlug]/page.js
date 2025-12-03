const SlugPage = ({ params }) => {
  return (
    <>
      <h1>Meal Detail Page</h1>
      <p>Details for meal : {params.slug}</p>
    </>
  );
};

export default SlugPage;

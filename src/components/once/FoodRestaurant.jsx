import FoodCard from "../shared/cards/FoodCard";

const FoodRestaurant = ({ store }) => {
  if (!store) return null;
  return (
    <div>
      <FoodCard key={store.id} store={store} />
    </div>
  );
};

export default FoodRestaurant;

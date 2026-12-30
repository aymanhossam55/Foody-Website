import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import Layout from "../components/layout/Layout";
import Login from "../components/Auth/Login";
import Register from "../components/Auth/Register";
import ChooseRole from "../components/Auth/ChooseRole";
import Home from "../pages/Home/Home";
import NotFound from "../components/once/NotFound";
import BusinessRoute from "../components/common/BusinessRoute";
import Spinner from "../components/shared/Loading/Spinner";

// Heavy / less-frequently-used pages are code-split to keep the initial
// bundle small (login + home load first).
const AddChef = lazy(() => import("../pages/Add_chef/AddChef"));
const AddRecipe = lazy(() => import("../pages/Add_Recipe/AddRecipe"));
const AddStore = lazy(() => import("../pages/Add_Store/Add_Store"));
const AddMeal = lazy(() => import("../pages/Add_Meal/AddMeal"));
const NeedChef = lazy(() => import("../pages/Need_Chef/NeedChef"));
const Chef = lazy(() => import("../pages/Chef/Chef"));
const ChefProfile = lazy(() => import("../pages/Chef/ChefProfile"));
const List = lazy(() => import("../pages/Lists/List"));
const UserProfile = lazy(() => import("../components/once/UserProfile"));
const ViewStore = lazy(() => import("../pages/Lists/StoresTable/ViewStore"));
const ViewChef = lazy(() => import("../pages/Lists/ChefsTable/ViewChef"));
const ViewRecipe = lazy(() => import("../pages/Lists/RecipesTable/ViewRecipe"));
const EditRecipe = lazy(() => import("../pages/Lists/RecipesTable/EditRecipe"));
const EditChef = lazy(() => import("../pages/Lists/ChefsTable/EditChef"));
const EditStore = lazy(() => import("../pages/Lists/StoresTable/EditStore"));
const RecipeDetails = lazy(() => import("../pages/Recipe/RecipeDetails"));
const AuthCallback = lazy(() => import("../components/Auth/AuthCallback"));
const ChooseRoleWithGoogle = lazy(
  () => import("../components/Auth/ChooseRoleWithGoogle")
);
const StoreProfile = lazy(() => import("../pages/Product/StoreProfile"));
const UnderConstruction = lazy(
  () => import("../pages/UnderConstruction/UnderConstruction")
);
const Favorites = lazy(() => import("../components/once/Favorites"));
const ViewMeal = lazy(() => import("../pages/Lists/MealsTable/ViewMeal"));
const EditMeal = lazy(() => import("../pages/Lists/MealsTable/EditMeal"));
const Discount = lazy(() => import("../pages/Discount/Discount"));
const Login2 = lazy(() => import("../components/Auth/Login_2"));

const PageFallback = () => <Spinner className="py-24" />;

const AppRouter = () => {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        {/* 🔓 Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/login2" element={<Login2 />} />
        <Route path="/register" element={<Register />} />
        <Route path="/choose-role" element={<ChooseRole />} />
        <Route
          path="/choose-role-with-google"
          element={<ChooseRoleWithGoogle />}
        />
        <Route path="/auth/callback" element={<AuthCallback />} />

        {/* 🔒 Protected routes inside Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          {/* Business-only pages */}
          <Route element={<BusinessRoute />}>
            <Route path="/list" element={<List />} />
            <Route path="/chef/view/:id" element={<ViewChef />} />
            <Route path="/store/view/:id" element={<ViewStore />} />
            <Route path="/recipe/view/:id" element={<ViewRecipe />} />
            <Route path="/recipe/edit/:id" element={<EditRecipe />} />
            <Route path="/chef/edit/:id" element={<EditChef />} />
            <Route path="/store/edit/:id" element={<EditStore />} />
            <Route path="/add-chef" element={<AddChef />} />
            <Route path="/add-recipe" element={<AddRecipe />} />
            <Route path="/add-store" element={<AddStore />} />
            <Route path="/add-meal" element={<AddMeal />} />
            <Route path="/view-meal/:id" element={<ViewMeal />} />
            <Route path="/edit-meal/:id" element={<EditMeal />} />
          </Route>

          <Route path="/user-profile" element={<UserProfile />} />
          <Route path="/chef" element={<Chef />} />
          <Route path="/chef/:id" element={<ChefProfile />} />
          <Route path="/store/:id" element={<StoreProfile />} />
          <Route path="/recipe/:id" element={<RecipeDetails />} />
          <Route path="/discount" element={<Discount />} />
          <Route path="/chefneed/:id" element={<NeedChef />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/under-construction" element={<UnderConstruction />} />

          {/* Fallback for unknown routes inside the app shell */}
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Catch-all outside the layout too (e.g. unknown public paths) */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRouter;

import { View, Text, ScrollView, TouchableOpacity, FlatList, RefreshControl } from "react-native";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { MealAPI } from "../../services/mealAPI";
import { homeStyles } from "../../assets/styles/home.styles";
import { Image } from "expo-image";
import { COLORS } from "../../constants/colors";
import { Ionicons } from "@expo/vector-icons";
import CategoryFilter from "../../components/CategoryFilter";
import RecipeCard from "../../components/RecipeCard";
import LoadingSpinner from "../../components/LoadingSpinner";
import BtnFilter from "../../components/btnFilter.jsx";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const HomeScreen = () => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [featuredRecipe, setFeaturedRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filters, setFilters] = useState({
    type: 'Tous',
    chauffage: 'Tous',
    pieces: 'Tous',
    surface: 'Tous',
    prix: 'tous'
  });

  const loadData = async () => {
    try {
      setLoading(true);

      const [apiCategories, randomMeals, featuredMeal] = await Promise.all([
        MealAPI.getCategories(),
        MealAPI.getRandomMeals(12),
        MealAPI.getRandomMeal(),
      ]);

      const transformedCategories = apiCategories.map((cat, index) => ({
        id: index + 1,
        name: cat.strCategory,
        image: cat.strCategoryThumb,
        description: cat.strCategoryDescription,
      }));

      setCategories(transformedCategories);

      if (!selectedCategory) setSelectedCategory(transformedCategories[0].name);

      const transformedMeals = randomMeals
        .map((meal) => MealAPI.transformMealData(meal))
        .filter((meal) => meal !== null);

      setRecipes(transformedMeals);

      const transformedFeatured = MealAPI.transformMealData(featuredMeal);
      setFeaturedRecipe(transformedFeatured);
    } catch (error) {
      console.log("Error loading the data", error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategoryData = async (category) => {
    try {
      const meals = await MealAPI.filterByCategory(category);
      const transformedMeals = meals
        .map((meal) => MealAPI.transformMealData(meal))
        .filter((meal) => meal !== null);
      setRecipes(transformedMeals);
    } catch (error) {
      console.error("Error loading category data:", error);
      setRecipes([]);
    }
  };

  const handleCategorySelect = async (category) => {
    setSelectedCategory(category);
    await loadCategoryData(category);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // await sleep(2000);
    await loadData();
    setRefreshing(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading && !refreshing) return <LoadingSpinner message="Loading delicions recipes..." />;

  return (
    <View style={homeStyles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
          />
        }
        contentContainerStyle={homeStyles.scrollContent}
      >
        {/*  ESPACE DU HAUT ***********************************/}
        <View style={homeStyles.welcomeSection}></View>

       {/* IMAGE EN-TETE ************************************/}
        {featuredRecipe && (
          <View style={homeStyles.featuredSection}>
            <TouchableOpacity
              style={homeStyles.featuredCard}
              activeOpacity={0.9}
              onPress={() => router.push(`/recipe/${featuredRecipe.id}`)}
            >
              <View style={homeStyles.featuredImageContainer}>
                <Image
                  source={require('../../assets/images/albi.jpg')}
                  style={homeStyles.featuredImage}
                  contentFit="cover"
                  transition={500}
                />
                <View style={homeStyles.featuredOverlay}>
                  <View style={homeStyles.featuredBadge}>
                    <Text style={homeStyles.featuredBadgeText}>ALBIIMMOBILIER</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        )}
        
        
        {/* SELECT POUR FILTRES***************************/} 
        <View style={{ padding: 5, marginLeft: 10 }}>

          {/* Conteneur tableau */}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>

            {/* Colonne */}
            <View style={{ width: '30%', marginBottom: 8 }}>
              <Text style={{ fontWeight: 'bold' }}>Type</Text>
              <Text>{filters.type}</Text>
            </View>

            <View style={{ width: '25%', marginBottom: 8 }}>
              <Text style={{ fontWeight: 'bold' }}>Chauffage</Text>
              <Text>{filters.chauffage}</Text>
            </View>

            <View style={{ width: '20%', marginBottom: 8 }}>
              <Text style={{ fontWeight: 'bold' }}>Pièces</Text>
              <Text>{filters.pieces}</Text>
            </View>

            <View style={{ width: '25%', marginBottom: 8 }}>
              <Text style={{ fontWeight: 'bold' }}>Surface</Text>
              <Text>{"<"+filters.surface} m²</Text>
            </View>

            <View style={{ width: '25%', marginBottom: 8 }}>
              <Text style={{ fontWeight: 'bold' }}>Prix</Text>
              <Text>{">"+filters.prix} €</Text>
            </View>


          {/* Bouton */}
          <BtnFilter
            initialFilters={filters}
            onApply={(selectedFilters) => setFilters(selectedFilters)}
          />
          
          </View>

        </View>



        <View style={homeStyles.recipesSection}>

          {recipes.length > 0 ? (
            <FlatList
              data={recipes}
              renderItem={({ item }) => <RecipeCard recipe={item} />}
              keyExtractor={(item) => item.id.toString()}
              numColumns={2}
              columnWrapperStyle={homeStyles.row}
              contentContainerStyle={homeStyles.recipesGrid}
              scrollEnabled={false}
              // ListEmptyComponent={}
            />
          ) : (
            <View style={homeStyles.emptyState}>
              <Ionicons name="restaurant-outline" size={64} color={COLORS.textLight} />
              <Text style={homeStyles.emptyTitle}>No recipes found</Text>
              <Text style={homeStyles.emptyDescription}>Try a different category</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};
export default HomeScreen;

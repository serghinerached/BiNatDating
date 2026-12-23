import { Dimensions, StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

const { height } = Dimensions.get("window");

export const annonceDetailStyles = StyleSheet.create({
  gridContainer: {
    margin:10,
    flexDirection: 'row',
    flexWrap: 'wrap',    
  },

  imageContainer: {
  width: '33.33%',
  aspectRatio: 1,
  padding: 2,
},

  gridImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8, // optionnel
    borderWidth:1
  },

imageContainerDpeGes: {
  width: '67%',
  aspectRatio: 1,
  borderWidth:1,
},

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerContainer: {
    height: height * 0.4,
    position: "relative",
    marginBottom:20
  },

  headerImage: {
    width: "100%",
    height: "120%",
  },
  gradientOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "60%",
  },
  floatingButtons: {
    margin:10,
    flexDirection: "row",
    alignContent:"center",
    alignItems:"center"
  },
  floatingButton: {
    width: 40,
    height: 40,
    borderRadius: 22,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    justifyContent: "center",
    alignItems: "center",
    backdropFilter: "blur(10px)",
  },
   floatingButton1: {
    width: 40,
    height: 40,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    backdropFilter: "blur(10px)",
  },
  
  titleSection: {
    marginTop:10,
    flexDirection: "row",
  },
  
  categoryBadge: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  categoryText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  annoncePrix: {
    fontSize: 25,
    fontWeight: "bold",
    color: COLORS.black,
    marginBottom: 50,
    flex:1,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 10,
  },
  locationText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "500",
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  contentSection: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: 250,
    paddingTop: 20,
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
   contentSectionDPEGES: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 10,
    paddingHorizontal: 16,
    paddingBottom: 10,
    flex:1,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 15,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statCardInfos: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderWidth:1,
    borderColor:"black",
    borderRadius: 20,
    padding:10,
    alignItems: "left",
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    height:300,
    width: "100%",
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  statValue: {
    fontSize: 15,
    fontWeight: "bold",
    color: COLORS.black,
    //marginBottom: 2,
  },
  
  statValueInfos: {
    fontSize: 10,
    fontWeight: "bold",
    color: COLORS.black,
    //marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: "center",
    fontWeight: "500",
  },
  sectionContainer: {
    //marginBottom: 20,
    margin: 10
  },
  sectionContainerContact: {
    margin: 10,
    marginBottom:20,
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
    borderWidth:1,
    borderColor:"black",
    borderRadius: 20,
    padding: 5,
  },

  sectionTitleRow2: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginLeft:10
  },

   sectionTabAnnonces: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
    margin: 10,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 10,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,

  },
   sectionTypeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginLeft:10,
    marginTop:10,
    marginBottom: 5,
  },
  
  sectionPrixRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginLeft:10,
    marginBottom: 5,
  },
  sectionPrixRowCenter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginLeft:10,
    marginBottom: 5,
  },
  sectionDpeRow: {
    alignItems: "left",
    gap: 5,
    marginLeft:10,
    marginBottom: 5,
  },
  sectionIcon: {
    width: 50,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
   sectionIconTrash: {
    width: 34,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginLeft:25
  },
  sectionIconTrash2: {
    width: 34,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginLeft:3
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: COLORS.black,
    marginTop:5    
  },

  styleInput: {
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 6,
    paddingHorizontal: 5,
    fontSize: 15,
    lineHeight: 18,        // contrôle la hauteur réelle du texte
    paddingVertical: 4,   // espace autour du texte
    color: "#000",
    textAlignVertical: "center",
  },

  sectionTitleContact: {
    fontSize: 15,
    fontWeight: "bold",
    color: COLORS.text,
  },
  sectionNumber: {
    fontSize: 13,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom:5
  },
  
  AnnoncePrix2: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  countText: {
    color: COLORS.black,
    fontSize: 20,
    fontWeight: "bold",
  },
   countText2: {
    color: COLORS.black,
    fontSize: 20,
    fontWeight: "bold",
  },
  videoCard: {
    height: 220,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: COLORS.card,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  webview: {
    flex: 1,
  },
  ingredientsGrid: {
    gap: 12,
  },
  ingredientCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 16,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    gap: 12,
  },
  ingredientNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary + "20",
    justifyContent: "center",
    alignItems: "center",
  },
  ingredientNumberText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "bold",
  },
  ingredientText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 22,
  },
  ingredientCheck: {
    opacity: 0.5,
  },
  instructionsContainer: {
    gap: 16,
  },
  instructionCard: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    gap: 16,
  },
  stepIndicator: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  stepNumber: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  instructionContent: {
    flex: 1,
  },
  instructionText: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 24,
    marginBottom: 12,
  },
  instructionFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  stepLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    fontWeight: "500",
  },
  completeButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primary + "20",
    justifyContent: "center",
    alignItems: "center",
  },

  primaryButton: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    gap: 10,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.card,
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.primary,
    gap: 10,
  },
  secondaryButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: "bold",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorContent: {
    alignItems: "center",
    padding: 32,
  },
  errorTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.white,
    marginTop: 20,
    marginBottom: 12,
  },
  errorDescription: {
    fontSize: 16,
    color: COLORS.white,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32,
    opacity: 0.9,
  },
  errorButton: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
  },
  errorButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: "bold",
  },

  numDateBox: {
    flexDirection: "row",
    gap: 5,
    width:195,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 5,
    alignItems: "left",
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    height:30,
    marginBottom:10,
    marginTop:10,
    marginLeft:5
  },

  containerId: {
    flexDirection: 'row',
    padding: 10,
  },

  leftColumn: {
    flex: 1,
    marginRight:5,
    borderColor:"black",
    borderRadius:8,
    marginLeft:15
  },

  rightColumn: {
    flex: 1,
    gap:5,
    width: "30%",
  },

  leftBox1: {
    flexDirection: "row",
    gap: 5,
    padding: 5,
    alignItems: "left",
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
 //   shadowOpacity: 0.1,
    shadowRadius: 8,
//    elevation: 4,
    height:40,
  },
  leftBox2: {
    flexDirection: "row",
    gap: 5,
  //  width:180,
  //  backgroundColor: COLORS.card,
  //  borderBottomLeftRadius: 20,
  //  borderBottomRightRadius: 20,
    padding: 5,
    alignItems: "left",
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    height:40,
    
  },

   leftBox: {
    flexDirection: "row",
    gap: 5,
    padding: 5,
    alignItems: "left",
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    height:40,
  },

  leftBox3: {
    gap: 5,
    padding: 5,
    alignItems: "left",
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    height:40,
  },

  rightBox: {
    gap:5,
    flex: 1,               // 👈 moitié de la hauteur
    borderWidth:1,
    borderColor:"black",
    borderRadius: 6,
    flexDirection:"row",
    padding: 5,

  },

selectBox: {
  marginTop: 5,
  borderWidth: 1,
  borderColor: "black",
  borderRadius: 6,
  paddingHorizontal: 10,
},

  modalOverlay: {
  flex: 1,
  backgroundColor: "rgba(0,0,0,0.3)",
  justifyContent: "center",
  alignItems: "center",
},

modalContent: {
  backgroundColor: "white",
  borderRadius: 8,
  width: 100,
},

option: {
  padding: 5,
  borderWidth: 1,
  borderColor: "black",
},
gridContainer2: {
    margin: 10,
    alignItems:"center"
  },
  cell: {
    width: 80,
    height: 80,
    borderWidth: 1,
    borderColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 2,
  },
  image: {
    width: '100%',
    height: '100%',
  },


 
});

gdjs.PantallaFinalCode = {};
gdjs.PantallaFinalCode.localVariables = [];
gdjs.PantallaFinalCode.idToCallbackMap = new Map();
gdjs.PantallaFinalCode.GDNewTextObjects1= [];
gdjs.PantallaFinalCode.GDNewTextObjects2= [];
gdjs.PantallaFinalCode.GDNewSpriteObjects1= [];
gdjs.PantallaFinalCode.GDNewSpriteObjects2= [];
gdjs.PantallaFinalCode.GDJugar_9595de_9595nuevoObjects1= [];
gdjs.PantallaFinalCode.GDJugar_9595de_9595nuevoObjects2= [];
gdjs.PantallaFinalCode.GDMenuInicioObjects1= [];
gdjs.PantallaFinalCode.GDMenuInicioObjects2= [];
gdjs.PantallaFinalCode.GDNewSprite2Objects1= [];
gdjs.PantallaFinalCode.GDNewSprite2Objects2= [];
gdjs.PantallaFinalCode.GD_95161Felicidades_9595Objects1= [];
gdjs.PantallaFinalCode.GD_95161Felicidades_9595Objects2= [];
gdjs.PantallaFinalCode.GDPlayerObjects1= [];
gdjs.PantallaFinalCode.GDPlayerObjects2= [];
gdjs.PantallaFinalCode.GDEnemyObjects1= [];
gdjs.PantallaFinalCode.GDEnemyObjects2= [];
gdjs.PantallaFinalCode.GDCoinObjects1= [];
gdjs.PantallaFinalCode.GDCoinObjects2= [];
gdjs.PantallaFinalCode.GDBackgroundObjects1= [];
gdjs.PantallaFinalCode.GDBackgroundObjects2= [];
gdjs.PantallaFinalCode.GDskeleton1Objects1= [];
gdjs.PantallaFinalCode.GDskeleton1Objects2= [];
gdjs.PantallaFinalCode.GDvampireObjects1= [];
gdjs.PantallaFinalCode.GDvampireObjects2= [];
gdjs.PantallaFinalCode.GDskeleton2Objects1= [];
gdjs.PantallaFinalCode.GDskeleton2Objects2= [];
gdjs.PantallaFinalCode.GDSoldierObjects1= [];
gdjs.PantallaFinalCode.GDSoldierObjects2= [];
gdjs.PantallaFinalCode.GDpoltal_9595n2Objects1= [];
gdjs.PantallaFinalCode.GDpoltal_9595n2Objects2= [];
gdjs.PantallaFinalCode.GDBoton_9595JugarObjects1= [];
gdjs.PantallaFinalCode.GDBoton_9595JugarObjects2= [];
gdjs.PantallaFinalCode.GDDiamon2Objects1= [];
gdjs.PantallaFinalCode.GDDiamon2Objects2= [];
gdjs.PantallaFinalCode.GDDiamon3Objects1= [];
gdjs.PantallaFinalCode.GDDiamon3Objects2= [];
gdjs.PantallaFinalCode.GDDiamon4Objects1= [];
gdjs.PantallaFinalCode.GDDiamon4Objects2= [];
gdjs.PantallaFinalCode.GDknight_9595staticObjects1= [];
gdjs.PantallaFinalCode.GDknight_9595staticObjects2= [];
gdjs.PantallaFinalCode.GDsoldier_9595staticObjects1= [];
gdjs.PantallaFinalCode.GDsoldier_9595staticObjects2= [];
gdjs.PantallaFinalCode.GDLogo_9595UTOMObjects1= [];
gdjs.PantallaFinalCode.GDLogo_9595UTOMObjects2= [];


gdjs.PantallaFinalCode.mapOfGDgdjs_9546PantallaFinalCode_9546GDMenuInicioObjects1Objects = Hashtable.newFrom({"MenuInicio": gdjs.PantallaFinalCode.GDMenuInicioObjects1});
gdjs.PantallaFinalCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "time_for_adventure.mp3", 0, true, 40, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MenuInicio"), gdjs.PantallaFinalCode.GDMenuInicioObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.PantallaFinalCode.mapOfGDgdjs_9546PantallaFinalCode_9546GDMenuInicioObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "MenuInicio", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.PantallaFinalCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.PantallaFinalCode.GDNewTextObjects1.length = 0;
gdjs.PantallaFinalCode.GDNewTextObjects2.length = 0;
gdjs.PantallaFinalCode.GDNewSpriteObjects1.length = 0;
gdjs.PantallaFinalCode.GDNewSpriteObjects2.length = 0;
gdjs.PantallaFinalCode.GDJugar_9595de_9595nuevoObjects1.length = 0;
gdjs.PantallaFinalCode.GDJugar_9595de_9595nuevoObjects2.length = 0;
gdjs.PantallaFinalCode.GDMenuInicioObjects1.length = 0;
gdjs.PantallaFinalCode.GDMenuInicioObjects2.length = 0;
gdjs.PantallaFinalCode.GDNewSprite2Objects1.length = 0;
gdjs.PantallaFinalCode.GDNewSprite2Objects2.length = 0;
gdjs.PantallaFinalCode.GD_95161Felicidades_9595Objects1.length = 0;
gdjs.PantallaFinalCode.GD_95161Felicidades_9595Objects2.length = 0;
gdjs.PantallaFinalCode.GDPlayerObjects1.length = 0;
gdjs.PantallaFinalCode.GDPlayerObjects2.length = 0;
gdjs.PantallaFinalCode.GDEnemyObjects1.length = 0;
gdjs.PantallaFinalCode.GDEnemyObjects2.length = 0;
gdjs.PantallaFinalCode.GDCoinObjects1.length = 0;
gdjs.PantallaFinalCode.GDCoinObjects2.length = 0;
gdjs.PantallaFinalCode.GDBackgroundObjects1.length = 0;
gdjs.PantallaFinalCode.GDBackgroundObjects2.length = 0;
gdjs.PantallaFinalCode.GDskeleton1Objects1.length = 0;
gdjs.PantallaFinalCode.GDskeleton1Objects2.length = 0;
gdjs.PantallaFinalCode.GDvampireObjects1.length = 0;
gdjs.PantallaFinalCode.GDvampireObjects2.length = 0;
gdjs.PantallaFinalCode.GDskeleton2Objects1.length = 0;
gdjs.PantallaFinalCode.GDskeleton2Objects2.length = 0;
gdjs.PantallaFinalCode.GDSoldierObjects1.length = 0;
gdjs.PantallaFinalCode.GDSoldierObjects2.length = 0;
gdjs.PantallaFinalCode.GDpoltal_9595n2Objects1.length = 0;
gdjs.PantallaFinalCode.GDpoltal_9595n2Objects2.length = 0;
gdjs.PantallaFinalCode.GDBoton_9595JugarObjects1.length = 0;
gdjs.PantallaFinalCode.GDBoton_9595JugarObjects2.length = 0;
gdjs.PantallaFinalCode.GDDiamon2Objects1.length = 0;
gdjs.PantallaFinalCode.GDDiamon2Objects2.length = 0;
gdjs.PantallaFinalCode.GDDiamon3Objects1.length = 0;
gdjs.PantallaFinalCode.GDDiamon3Objects2.length = 0;
gdjs.PantallaFinalCode.GDDiamon4Objects1.length = 0;
gdjs.PantallaFinalCode.GDDiamon4Objects2.length = 0;
gdjs.PantallaFinalCode.GDknight_9595staticObjects1.length = 0;
gdjs.PantallaFinalCode.GDknight_9595staticObjects2.length = 0;
gdjs.PantallaFinalCode.GDsoldier_9595staticObjects1.length = 0;
gdjs.PantallaFinalCode.GDsoldier_9595staticObjects2.length = 0;
gdjs.PantallaFinalCode.GDLogo_9595UTOMObjects1.length = 0;
gdjs.PantallaFinalCode.GDLogo_9595UTOMObjects2.length = 0;

gdjs.PantallaFinalCode.eventsList0(runtimeScene);
gdjs.PantallaFinalCode.GDNewTextObjects1.length = 0;
gdjs.PantallaFinalCode.GDNewTextObjects2.length = 0;
gdjs.PantallaFinalCode.GDNewSpriteObjects1.length = 0;
gdjs.PantallaFinalCode.GDNewSpriteObjects2.length = 0;
gdjs.PantallaFinalCode.GDJugar_9595de_9595nuevoObjects1.length = 0;
gdjs.PantallaFinalCode.GDJugar_9595de_9595nuevoObjects2.length = 0;
gdjs.PantallaFinalCode.GDMenuInicioObjects1.length = 0;
gdjs.PantallaFinalCode.GDMenuInicioObjects2.length = 0;
gdjs.PantallaFinalCode.GDNewSprite2Objects1.length = 0;
gdjs.PantallaFinalCode.GDNewSprite2Objects2.length = 0;
gdjs.PantallaFinalCode.GD_95161Felicidades_9595Objects1.length = 0;
gdjs.PantallaFinalCode.GD_95161Felicidades_9595Objects2.length = 0;
gdjs.PantallaFinalCode.GDPlayerObjects1.length = 0;
gdjs.PantallaFinalCode.GDPlayerObjects2.length = 0;
gdjs.PantallaFinalCode.GDEnemyObjects1.length = 0;
gdjs.PantallaFinalCode.GDEnemyObjects2.length = 0;
gdjs.PantallaFinalCode.GDCoinObjects1.length = 0;
gdjs.PantallaFinalCode.GDCoinObjects2.length = 0;
gdjs.PantallaFinalCode.GDBackgroundObjects1.length = 0;
gdjs.PantallaFinalCode.GDBackgroundObjects2.length = 0;
gdjs.PantallaFinalCode.GDskeleton1Objects1.length = 0;
gdjs.PantallaFinalCode.GDskeleton1Objects2.length = 0;
gdjs.PantallaFinalCode.GDvampireObjects1.length = 0;
gdjs.PantallaFinalCode.GDvampireObjects2.length = 0;
gdjs.PantallaFinalCode.GDskeleton2Objects1.length = 0;
gdjs.PantallaFinalCode.GDskeleton2Objects2.length = 0;
gdjs.PantallaFinalCode.GDSoldierObjects1.length = 0;
gdjs.PantallaFinalCode.GDSoldierObjects2.length = 0;
gdjs.PantallaFinalCode.GDpoltal_9595n2Objects1.length = 0;
gdjs.PantallaFinalCode.GDpoltal_9595n2Objects2.length = 0;
gdjs.PantallaFinalCode.GDBoton_9595JugarObjects1.length = 0;
gdjs.PantallaFinalCode.GDBoton_9595JugarObjects2.length = 0;
gdjs.PantallaFinalCode.GDDiamon2Objects1.length = 0;
gdjs.PantallaFinalCode.GDDiamon2Objects2.length = 0;
gdjs.PantallaFinalCode.GDDiamon3Objects1.length = 0;
gdjs.PantallaFinalCode.GDDiamon3Objects2.length = 0;
gdjs.PantallaFinalCode.GDDiamon4Objects1.length = 0;
gdjs.PantallaFinalCode.GDDiamon4Objects2.length = 0;
gdjs.PantallaFinalCode.GDknight_9595staticObjects1.length = 0;
gdjs.PantallaFinalCode.GDknight_9595staticObjects2.length = 0;
gdjs.PantallaFinalCode.GDsoldier_9595staticObjects1.length = 0;
gdjs.PantallaFinalCode.GDsoldier_9595staticObjects2.length = 0;
gdjs.PantallaFinalCode.GDLogo_9595UTOMObjects1.length = 0;
gdjs.PantallaFinalCode.GDLogo_9595UTOMObjects2.length = 0;


return;

}

gdjs['PantallaFinalCode'] = gdjs.PantallaFinalCode;

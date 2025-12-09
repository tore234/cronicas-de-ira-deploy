gdjs.pruebaCode = {};
gdjs.pruebaCode.localVariables = [];
gdjs.pruebaCode.idToCallbackMap = new Map();
gdjs.pruebaCode.GDBoundaryObjects1_1final = [];

gdjs.pruebaCode.GDEnemyObjects1_1final = [];

gdjs.pruebaCode.GDPlayerObjects1_1final = [];

gdjs.pruebaCode.GDskeleton1Objects1_1final = [];

gdjs.pruebaCode.GDskeleton2Objects1_1final = [];

gdjs.pruebaCode.GDPlatform_9595BridgeObjects1= [];
gdjs.pruebaCode.GDPlatform_9595BridgeObjects2= [];
gdjs.pruebaCode.GDPlatform_9595MovingObjects1= [];
gdjs.pruebaCode.GDPlatform_9595MovingObjects2= [];
gdjs.pruebaCode.GDBoundaryObjects1= [];
gdjs.pruebaCode.GDBoundaryObjects2= [];
gdjs.pruebaCode.GDTutorialObjects1= [];
gdjs.pruebaCode.GDTutorialObjects2= [];
gdjs.pruebaCode.GDUI_9595ScoreObjects1= [];
gdjs.pruebaCode.GDUI_9595ScoreObjects2= [];
gdjs.pruebaCode.GDLeftArrowRoundButtonObjects1= [];
gdjs.pruebaCode.GDLeftArrowRoundButtonObjects2= [];
gdjs.pruebaCode.GDRightArrowRoundButtonObjects1= [];
gdjs.pruebaCode.GDRightArrowRoundButtonObjects2= [];
gdjs.pruebaCode.GDTopArrowRoundButtonObjects1= [];
gdjs.pruebaCode.GDTopArrowRoundButtonObjects2= [];
gdjs.pruebaCode.GDPerso1Objects1= [];
gdjs.pruebaCode.GDPerso1Objects2= [];
gdjs.pruebaCode.GDskeleton1Objects1= [];
gdjs.pruebaCode.GDskeleton1Objects2= [];
gdjs.pruebaCode.GDskeleton2Objects1= [];
gdjs.pruebaCode.GDskeleton2Objects2= [];
gdjs.pruebaCode.GDvampireObjects1= [];
gdjs.pruebaCode.GDvampireObjects2= [];
gdjs.pruebaCode.GDSoldierObjects1= [];
gdjs.pruebaCode.GDSoldierObjects2= [];
gdjs.pruebaCode.GDpoltal_9595n2Objects1= [];
gdjs.pruebaCode.GDpoltal_9595n2Objects2= [];
gdjs.pruebaCode.GDTilemap_9595LevelObjects1= [];
gdjs.pruebaCode.GDTilemap_9595LevelObjects2= [];
gdjs.pruebaCode.GDPlayerObjects1= [];
gdjs.pruebaCode.GDPlayerObjects2= [];
gdjs.pruebaCode.GDEnemyObjects1= [];
gdjs.pruebaCode.GDEnemyObjects2= [];
gdjs.pruebaCode.GDCoinObjects1= [];
gdjs.pruebaCode.GDCoinObjects2= [];
gdjs.pruebaCode.GDBackgroundObjects1= [];
gdjs.pruebaCode.GDBackgroundObjects2= [];
gdjs.pruebaCode.GDskeleton1Objects1= [];
gdjs.pruebaCode.GDskeleton1Objects2= [];
gdjs.pruebaCode.GDvampireObjects1= [];
gdjs.pruebaCode.GDvampireObjects2= [];
gdjs.pruebaCode.GDskeleton2Objects1= [];
gdjs.pruebaCode.GDskeleton2Objects2= [];
gdjs.pruebaCode.GDSoldierObjects1= [];
gdjs.pruebaCode.GDSoldierObjects2= [];
gdjs.pruebaCode.GDpoltal_9595n2Objects1= [];
gdjs.pruebaCode.GDpoltal_9595n2Objects2= [];
gdjs.pruebaCode.GDBoton_9595JugarObjects1= [];
gdjs.pruebaCode.GDBoton_9595JugarObjects2= [];
gdjs.pruebaCode.GDDiamon2Objects1= [];
gdjs.pruebaCode.GDDiamon2Objects2= [];
gdjs.pruebaCode.GDDiamon3Objects1= [];
gdjs.pruebaCode.GDDiamon3Objects2= [];
gdjs.pruebaCode.GDDiamon4Objects1= [];
gdjs.pruebaCode.GDDiamon4Objects2= [];
gdjs.pruebaCode.GDknight_9595staticObjects1= [];
gdjs.pruebaCode.GDknight_9595staticObjects2= [];
gdjs.pruebaCode.GDsoldier_9595staticObjects1= [];
gdjs.pruebaCode.GDsoldier_9595staticObjects2= [];
gdjs.pruebaCode.GDLogo_9595UTOMObjects1= [];
gdjs.pruebaCode.GDLogo_9595UTOMObjects2= [];


gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.pruebaCode.GDPlayerObjects1});
gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDCoinObjects1Objects = Hashtable.newFrom({"Coin": gdjs.pruebaCode.GDCoinObjects1});
gdjs.pruebaCode.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.pruebaCode.GDEnemyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.pruebaCode.GDTilemap_9595LevelObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.pruebaCode.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDEnemyObjects1[0].getPointX("Checker")), (( gdjs.pruebaCode.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDEnemyObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDTilemap_9595LevelObjects1[k] = gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDEnemyObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.pruebaCode.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.pruebaCode.GDEnemyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.pruebaCode.GDTilemap_9595LevelObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.pruebaCode.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDEnemyObjects1[0].getPointX("Checker")), (( gdjs.pruebaCode.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDEnemyObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDTilemap_9595LevelObjects1[k] = gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDEnemyObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.pruebaCode.GDPlayerObjects2});
gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.pruebaCode.GDEnemyObjects2});
gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.pruebaCode.GDPlayerObjects2});
gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDskeleton1Objects2Objects = Hashtable.newFrom({"skeleton1": gdjs.pruebaCode.GDskeleton1Objects2});
gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.pruebaCode.GDPlayerObjects2});
gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDskeleton2Objects2Objects = Hashtable.newFrom({"skeleton2": gdjs.pruebaCode.GDskeleton2Objects2});
gdjs.pruebaCode.asyncCallback20078164 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.pruebaCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "prueba", false);
}
gdjs.pruebaCode.localVariables.length = 0;
}
gdjs.pruebaCode.idToCallbackMap.set(20078164, gdjs.pruebaCode.asyncCallback20078164);
gdjs.pruebaCode.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.pruebaCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.pruebaCode.asyncCallback20078164(runtimeScene, asyncObjectsList)), 20078164, asyncObjectsList);
}
}

}


};gdjs.pruebaCode.eventsList3 = function(runtimeScene) {

};gdjs.pruebaCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.pruebaCode.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.pruebaCode.GDskeleton2Objects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.pruebaCode.GDskeleton2Objects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDskeleton2Objects1[0].getPointX("Checker")), (( gdjs.pruebaCode.GDskeleton2Objects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDskeleton2Objects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDTilemap_9595LevelObjects1[k] = gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDskeleton2Objects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDskeleton2Objects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDskeleton2Objects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.pruebaCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.pruebaCode.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.pruebaCode.GDskeleton2Objects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.pruebaCode.GDskeleton2Objects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDskeleton2Objects1[0].getPointX("Checker")), (( gdjs.pruebaCode.GDskeleton2Objects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDskeleton2Objects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDTilemap_9595LevelObjects1[k] = gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDskeleton2Objects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDskeleton2Objects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDskeleton2Objects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.pruebaCode.eventsList6 = function(runtimeScene) {

};gdjs.pruebaCode.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.pruebaCode.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.pruebaCode.GDskeleton1Objects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.pruebaCode.GDskeleton1Objects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDskeleton1Objects1[0].getPointX("Checker")), (( gdjs.pruebaCode.GDskeleton1Objects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDskeleton1Objects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDTilemap_9595LevelObjects1[k] = gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDskeleton1Objects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDskeleton1Objects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDskeleton1Objects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.pruebaCode.eventsList8 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.pruebaCode.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.pruebaCode.GDskeleton1Objects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.pruebaCode.GDskeleton1Objects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDskeleton1Objects1[0].getPointX("Checker")), (( gdjs.pruebaCode.GDskeleton1Objects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDskeleton1Objects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDTilemap_9595LevelObjects1[k] = gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDskeleton1Objects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDskeleton1Objects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDskeleton1Objects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.pruebaCode.eventsList9 = function(runtimeScene) {

};gdjs.pruebaCode.eventsList10 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.pruebaCode.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.pruebaCode.GDvampireObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.pruebaCode.GDvampireObjects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDvampireObjects1[0].getPointX("Checker")), (( gdjs.pruebaCode.GDvampireObjects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDvampireObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDTilemap_9595LevelObjects1[k] = gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDvampireObjects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDvampireObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDvampireObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.pruebaCode.eventsList11 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.pruebaCode.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.pruebaCode.GDvampireObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.pruebaCode.GDvampireObjects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDvampireObjects1[0].getPointX("Checker")), (( gdjs.pruebaCode.GDvampireObjects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDvampireObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDTilemap_9595LevelObjects1[k] = gdjs.pruebaCode.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDvampireObjects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDvampireObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDvampireObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.pruebaCode.eventsList12 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.pruebaCode.GDPlayerObjects1);
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 4, "", 0);
}
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.pruebaCode.GDPlayerObjects1.length !== 0 ? gdjs.pruebaCode.GDPlayerObjects1[0] : null), true, "", 0);
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "time_for_adventure.mp3", 0, true, 40, 1);
}
}

}


{



}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.pruebaCode.GDBoundaryObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.pruebaCode.GDPlayerObjects1);
{gdjs.evtTools.camera.clampCamera(runtimeScene, (( gdjs.pruebaCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDPlayerObjects1[0].getPointX("")) - 1000, (( gdjs.pruebaCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDPlayerObjects1[0].getPointY("")) - 1000, (( gdjs.pruebaCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDPlayerObjects1[0].getPointX("")) + 1000, (( gdjs.pruebaCode.GDBoundaryObjects1.length === 0 ) ? 0 :gdjs.pruebaCode.GDBoundaryObjects1[0].getPointY("")), "", 0);
}
}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs.pruebaCode.GDCoinObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.pruebaCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDPlayerObjects1Objects, gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDCoinObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDCoinObjects1 */
gdjs.copyArray(runtimeScene.getObjects("UI_Score"), gdjs.pruebaCode.GDUI_9595ScoreObjects1);
{for(var i = 0, len = gdjs.pruebaCode.GDCoinObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDCoinObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.pruebaCode.GDUI_9595ScoreObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDUI_9595ScoreObjects1[i].getBehavior("Text").setText("Score: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "coin.wav", false, 50, 1);
}
}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.pruebaCode.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDEnemyObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDEnemyObjects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDEnemyObjects1[k] = gdjs.pruebaCode.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDEnemyObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.pruebaCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.pruebaCode.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDEnemyObjects1.length;i<l;++i) {
    if ( !(gdjs.pruebaCode.GDEnemyObjects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDEnemyObjects1[k] = gdjs.pruebaCode.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDEnemyObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.pruebaCode.eventsList1(runtimeScene);} //End of subevents
}

}


{



}


{

gdjs.pruebaCode.GDBoundaryObjects1.length = 0;

gdjs.pruebaCode.GDEnemyObjects1.length = 0;

gdjs.pruebaCode.GDPlayerObjects1.length = 0;

gdjs.pruebaCode.GDskeleton1Objects1.length = 0;

gdjs.pruebaCode.GDskeleton2Objects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.pruebaCode.GDBoundaryObjects1_1final.length = 0;
gdjs.pruebaCode.GDEnemyObjects1_1final.length = 0;
gdjs.pruebaCode.GDPlayerObjects1_1final.length = 0;
gdjs.pruebaCode.GDskeleton1Objects1_1final.length = 0;
gdjs.pruebaCode.GDskeleton2Objects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.pruebaCode.GDEnemyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.pruebaCode.GDPlayerObjects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDPlayerObjects2Objects, gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDEnemyObjects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.pruebaCode.GDEnemyObjects2.length; j < jLen ; ++j) {
        if ( gdjs.pruebaCode.GDEnemyObjects1_1final.indexOf(gdjs.pruebaCode.GDEnemyObjects2[j]) === -1 )
            gdjs.pruebaCode.GDEnemyObjects1_1final.push(gdjs.pruebaCode.GDEnemyObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.pruebaCode.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.pruebaCode.GDPlayerObjects1_1final.indexOf(gdjs.pruebaCode.GDPlayerObjects2[j]) === -1 )
            gdjs.pruebaCode.GDPlayerObjects1_1final.push(gdjs.pruebaCode.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.pruebaCode.GDBoundaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.pruebaCode.GDPlayerObjects2);
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDPlayerObjects2[i].getY() > (( gdjs.pruebaCode.GDBoundaryObjects2.length === 0 ) ? 0 :gdjs.pruebaCode.GDBoundaryObjects2[0].getPointY("")) ) {
        isConditionTrue_1 = true;
        gdjs.pruebaCode.GDPlayerObjects2[k] = gdjs.pruebaCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.pruebaCode.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.pruebaCode.GDBoundaryObjects2.length; j < jLen ; ++j) {
        if ( gdjs.pruebaCode.GDBoundaryObjects1_1final.indexOf(gdjs.pruebaCode.GDBoundaryObjects2[j]) === -1 )
            gdjs.pruebaCode.GDBoundaryObjects1_1final.push(gdjs.pruebaCode.GDBoundaryObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.pruebaCode.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.pruebaCode.GDPlayerObjects1_1final.indexOf(gdjs.pruebaCode.GDPlayerObjects2[j]) === -1 )
            gdjs.pruebaCode.GDPlayerObjects1_1final.push(gdjs.pruebaCode.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.pruebaCode.GDPlayerObjects2);
gdjs.copyArray(runtimeScene.getObjects("skeleton1"), gdjs.pruebaCode.GDskeleton1Objects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDPlayerObjects2Objects, gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDskeleton1Objects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.pruebaCode.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.pruebaCode.GDPlayerObjects1_1final.indexOf(gdjs.pruebaCode.GDPlayerObjects2[j]) === -1 )
            gdjs.pruebaCode.GDPlayerObjects1_1final.push(gdjs.pruebaCode.GDPlayerObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.pruebaCode.GDskeleton1Objects2.length; j < jLen ; ++j) {
        if ( gdjs.pruebaCode.GDskeleton1Objects1_1final.indexOf(gdjs.pruebaCode.GDskeleton1Objects2[j]) === -1 )
            gdjs.pruebaCode.GDskeleton1Objects1_1final.push(gdjs.pruebaCode.GDskeleton1Objects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.pruebaCode.GDBoundaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.pruebaCode.GDPlayerObjects2);
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDPlayerObjects2[i].getY() > (( gdjs.pruebaCode.GDBoundaryObjects2.length === 0 ) ? 0 :gdjs.pruebaCode.GDBoundaryObjects2[0].getPointY("")) ) {
        isConditionTrue_1 = true;
        gdjs.pruebaCode.GDPlayerObjects2[k] = gdjs.pruebaCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.pruebaCode.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.pruebaCode.GDBoundaryObjects2.length; j < jLen ; ++j) {
        if ( gdjs.pruebaCode.GDBoundaryObjects1_1final.indexOf(gdjs.pruebaCode.GDBoundaryObjects2[j]) === -1 )
            gdjs.pruebaCode.GDBoundaryObjects1_1final.push(gdjs.pruebaCode.GDBoundaryObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.pruebaCode.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.pruebaCode.GDPlayerObjects1_1final.indexOf(gdjs.pruebaCode.GDPlayerObjects2[j]) === -1 )
            gdjs.pruebaCode.GDPlayerObjects1_1final.push(gdjs.pruebaCode.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.pruebaCode.GDPlayerObjects2);
gdjs.copyArray(runtimeScene.getObjects("skeleton2"), gdjs.pruebaCode.GDskeleton2Objects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDPlayerObjects2Objects, gdjs.pruebaCode.mapOfGDgdjs_9546pruebaCode_9546GDskeleton2Objects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.pruebaCode.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.pruebaCode.GDPlayerObjects1_1final.indexOf(gdjs.pruebaCode.GDPlayerObjects2[j]) === -1 )
            gdjs.pruebaCode.GDPlayerObjects1_1final.push(gdjs.pruebaCode.GDPlayerObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.pruebaCode.GDskeleton2Objects2.length; j < jLen ; ++j) {
        if ( gdjs.pruebaCode.GDskeleton2Objects1_1final.indexOf(gdjs.pruebaCode.GDskeleton2Objects2[j]) === -1 )
            gdjs.pruebaCode.GDskeleton2Objects1_1final.push(gdjs.pruebaCode.GDskeleton2Objects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.pruebaCode.GDBoundaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.pruebaCode.GDPlayerObjects2);
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDPlayerObjects2[i].getY() > (( gdjs.pruebaCode.GDBoundaryObjects2.length === 0 ) ? 0 :gdjs.pruebaCode.GDBoundaryObjects2[0].getPointY("")) ) {
        isConditionTrue_1 = true;
        gdjs.pruebaCode.GDPlayerObjects2[k] = gdjs.pruebaCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.pruebaCode.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.pruebaCode.GDBoundaryObjects2.length; j < jLen ; ++j) {
        if ( gdjs.pruebaCode.GDBoundaryObjects1_1final.indexOf(gdjs.pruebaCode.GDBoundaryObjects2[j]) === -1 )
            gdjs.pruebaCode.GDBoundaryObjects1_1final.push(gdjs.pruebaCode.GDBoundaryObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.pruebaCode.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.pruebaCode.GDPlayerObjects1_1final.indexOf(gdjs.pruebaCode.GDPlayerObjects2[j]) === -1 )
            gdjs.pruebaCode.GDPlayerObjects1_1final.push(gdjs.pruebaCode.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.pruebaCode.GDBoundaryObjects1_1final, gdjs.pruebaCode.GDBoundaryObjects1);
gdjs.copyArray(gdjs.pruebaCode.GDEnemyObjects1_1final, gdjs.pruebaCode.GDEnemyObjects1);
gdjs.copyArray(gdjs.pruebaCode.GDPlayerObjects1_1final, gdjs.pruebaCode.GDPlayerObjects1);
gdjs.copyArray(gdjs.pruebaCode.GDskeleton1Objects1_1final, gdjs.pruebaCode.GDskeleton1Objects1);
gdjs.copyArray(gdjs.pruebaCode.GDskeleton2Objects1_1final, gdjs.pruebaCode.GDskeleton2Objects1);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Death");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.pruebaCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDPlayerObjects1[i].getBehavior("Animation").getAnimationName() == "Death" ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDPlayerObjects1[k] = gdjs.pruebaCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20077732);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDPlayerObjects1 */
{gdjs.evtTools.sound.playSound(runtimeScene, "hurt.wav", false, 50, 1);
}
{for(var i = 0, len = gdjs.pruebaCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDPlayerObjects1[i].activateBehavior("PlatformerObject", false);
}
}

{ //Subevents
gdjs.pruebaCode.eventsList2(runtimeScene);} //End of subevents
}

}


{



}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.systemInfo.hasTouchScreen(runtimeScene));
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LeftArrowRoundButton"), gdjs.pruebaCode.GDLeftArrowRoundButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("RightArrowRoundButton"), gdjs.pruebaCode.GDRightArrowRoundButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("TopArrowRoundButton"), gdjs.pruebaCode.GDTopArrowRoundButtonObjects1);
{for(var i = 0, len = gdjs.pruebaCode.GDLeftArrowRoundButtonObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDLeftArrowRoundButtonObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.pruebaCode.GDRightArrowRoundButtonObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDRightArrowRoundButtonObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.pruebaCode.GDTopArrowRoundButtonObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDTopArrowRoundButtonObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LeftArrowRoundButton"), gdjs.pruebaCode.GDLeftArrowRoundButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDLeftArrowRoundButtonObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDLeftArrowRoundButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDLeftArrowRoundButtonObjects1[k] = gdjs.pruebaCode.GDLeftArrowRoundButtonObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDLeftArrowRoundButtonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.pruebaCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.pruebaCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateControl("Left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("RightArrowRoundButton"), gdjs.pruebaCode.GDRightArrowRoundButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDRightArrowRoundButtonObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDRightArrowRoundButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDRightArrowRoundButtonObjects1[k] = gdjs.pruebaCode.GDRightArrowRoundButtonObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDRightArrowRoundButtonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.pruebaCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.pruebaCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateControl("Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TopArrowRoundButton"), gdjs.pruebaCode.GDTopArrowRoundButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDTopArrowRoundButtonObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDTopArrowRoundButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDTopArrowRoundButtonObjects1[k] = gdjs.pruebaCode.GDTopArrowRoundButtonObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDTopArrowRoundButtonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.pruebaCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.pruebaCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateControl("Jump");
}
}
}

}


{


gdjs.pruebaCode.eventsList3(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("skeleton2"), gdjs.pruebaCode.GDskeleton2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDskeleton2Objects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDskeleton2Objects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDskeleton2Objects1[k] = gdjs.pruebaCode.GDskeleton2Objects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDskeleton2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDskeleton2Objects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDskeleton2Objects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDskeleton2Objects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.pruebaCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("skeleton2"), gdjs.pruebaCode.GDskeleton2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDskeleton2Objects1.length;i<l;++i) {
    if ( !(gdjs.pruebaCode.GDskeleton2Objects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDskeleton2Objects1[k] = gdjs.pruebaCode.GDskeleton2Objects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDskeleton2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDskeleton2Objects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDskeleton2Objects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDskeleton2Objects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.pruebaCode.eventsList5(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


gdjs.pruebaCode.eventsList6(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("skeleton1"), gdjs.pruebaCode.GDskeleton1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDskeleton1Objects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDskeleton1Objects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDskeleton1Objects1[k] = gdjs.pruebaCode.GDskeleton1Objects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDskeleton1Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDskeleton1Objects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDskeleton1Objects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDskeleton1Objects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.pruebaCode.eventsList7(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("skeleton1"), gdjs.pruebaCode.GDskeleton1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDskeleton1Objects1.length;i<l;++i) {
    if ( !(gdjs.pruebaCode.GDskeleton1Objects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDskeleton1Objects1[k] = gdjs.pruebaCode.GDskeleton1Objects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDskeleton1Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDskeleton1Objects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDskeleton1Objects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDskeleton1Objects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.pruebaCode.eventsList8(runtimeScene);} //End of subevents
}

}


{


gdjs.pruebaCode.eventsList9(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("vampire"), gdjs.pruebaCode.GDvampireObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDvampireObjects1.length;i<l;++i) {
    if ( gdjs.pruebaCode.GDvampireObjects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDvampireObjects1[k] = gdjs.pruebaCode.GDvampireObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDvampireObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDvampireObjects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDvampireObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDvampireObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.pruebaCode.eventsList10(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("vampire"), gdjs.pruebaCode.GDvampireObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.pruebaCode.GDvampireObjects1.length;i<l;++i) {
    if ( !(gdjs.pruebaCode.GDvampireObjects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.pruebaCode.GDvampireObjects1[k] = gdjs.pruebaCode.GDvampireObjects1[i];
        ++k;
    }
}
gdjs.pruebaCode.GDvampireObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.pruebaCode.GDvampireObjects1 */
{for(var i = 0, len = gdjs.pruebaCode.GDvampireObjects1.length ;i < len;++i) {
    gdjs.pruebaCode.GDvampireObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.pruebaCode.eventsList11(runtimeScene);} //End of subevents
}

}


};

gdjs.pruebaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.pruebaCode.GDPlatform_9595BridgeObjects1.length = 0;
gdjs.pruebaCode.GDPlatform_9595BridgeObjects2.length = 0;
gdjs.pruebaCode.GDPlatform_9595MovingObjects1.length = 0;
gdjs.pruebaCode.GDPlatform_9595MovingObjects2.length = 0;
gdjs.pruebaCode.GDBoundaryObjects1.length = 0;
gdjs.pruebaCode.GDBoundaryObjects2.length = 0;
gdjs.pruebaCode.GDTutorialObjects1.length = 0;
gdjs.pruebaCode.GDTutorialObjects2.length = 0;
gdjs.pruebaCode.GDUI_9595ScoreObjects1.length = 0;
gdjs.pruebaCode.GDUI_9595ScoreObjects2.length = 0;
gdjs.pruebaCode.GDLeftArrowRoundButtonObjects1.length = 0;
gdjs.pruebaCode.GDLeftArrowRoundButtonObjects2.length = 0;
gdjs.pruebaCode.GDRightArrowRoundButtonObjects1.length = 0;
gdjs.pruebaCode.GDRightArrowRoundButtonObjects2.length = 0;
gdjs.pruebaCode.GDTopArrowRoundButtonObjects1.length = 0;
gdjs.pruebaCode.GDTopArrowRoundButtonObjects2.length = 0;
gdjs.pruebaCode.GDPerso1Objects1.length = 0;
gdjs.pruebaCode.GDPerso1Objects2.length = 0;
gdjs.pruebaCode.GDskeleton1Objects1.length = 0;
gdjs.pruebaCode.GDskeleton1Objects2.length = 0;
gdjs.pruebaCode.GDskeleton2Objects1.length = 0;
gdjs.pruebaCode.GDskeleton2Objects2.length = 0;
gdjs.pruebaCode.GDvampireObjects1.length = 0;
gdjs.pruebaCode.GDvampireObjects2.length = 0;
gdjs.pruebaCode.GDSoldierObjects1.length = 0;
gdjs.pruebaCode.GDSoldierObjects2.length = 0;
gdjs.pruebaCode.GDpoltal_9595n2Objects1.length = 0;
gdjs.pruebaCode.GDpoltal_9595n2Objects2.length = 0;
gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length = 0;
gdjs.pruebaCode.GDTilemap_9595LevelObjects2.length = 0;
gdjs.pruebaCode.GDPlayerObjects1.length = 0;
gdjs.pruebaCode.GDPlayerObjects2.length = 0;
gdjs.pruebaCode.GDEnemyObjects1.length = 0;
gdjs.pruebaCode.GDEnemyObjects2.length = 0;
gdjs.pruebaCode.GDCoinObjects1.length = 0;
gdjs.pruebaCode.GDCoinObjects2.length = 0;
gdjs.pruebaCode.GDBackgroundObjects1.length = 0;
gdjs.pruebaCode.GDBackgroundObjects2.length = 0;
gdjs.pruebaCode.GDskeleton1Objects1.length = 0;
gdjs.pruebaCode.GDskeleton1Objects2.length = 0;
gdjs.pruebaCode.GDvampireObjects1.length = 0;
gdjs.pruebaCode.GDvampireObjects2.length = 0;
gdjs.pruebaCode.GDskeleton2Objects1.length = 0;
gdjs.pruebaCode.GDskeleton2Objects2.length = 0;
gdjs.pruebaCode.GDSoldierObjects1.length = 0;
gdjs.pruebaCode.GDSoldierObjects2.length = 0;
gdjs.pruebaCode.GDpoltal_9595n2Objects1.length = 0;
gdjs.pruebaCode.GDpoltal_9595n2Objects2.length = 0;
gdjs.pruebaCode.GDBoton_9595JugarObjects1.length = 0;
gdjs.pruebaCode.GDBoton_9595JugarObjects2.length = 0;
gdjs.pruebaCode.GDDiamon2Objects1.length = 0;
gdjs.pruebaCode.GDDiamon2Objects2.length = 0;
gdjs.pruebaCode.GDDiamon3Objects1.length = 0;
gdjs.pruebaCode.GDDiamon3Objects2.length = 0;
gdjs.pruebaCode.GDDiamon4Objects1.length = 0;
gdjs.pruebaCode.GDDiamon4Objects2.length = 0;
gdjs.pruebaCode.GDknight_9595staticObjects1.length = 0;
gdjs.pruebaCode.GDknight_9595staticObjects2.length = 0;
gdjs.pruebaCode.GDsoldier_9595staticObjects1.length = 0;
gdjs.pruebaCode.GDsoldier_9595staticObjects2.length = 0;
gdjs.pruebaCode.GDLogo_9595UTOMObjects1.length = 0;
gdjs.pruebaCode.GDLogo_9595UTOMObjects2.length = 0;

gdjs.pruebaCode.eventsList12(runtimeScene);
gdjs.pruebaCode.GDPlatform_9595BridgeObjects1.length = 0;
gdjs.pruebaCode.GDPlatform_9595BridgeObjects2.length = 0;
gdjs.pruebaCode.GDPlatform_9595MovingObjects1.length = 0;
gdjs.pruebaCode.GDPlatform_9595MovingObjects2.length = 0;
gdjs.pruebaCode.GDBoundaryObjects1.length = 0;
gdjs.pruebaCode.GDBoundaryObjects2.length = 0;
gdjs.pruebaCode.GDTutorialObjects1.length = 0;
gdjs.pruebaCode.GDTutorialObjects2.length = 0;
gdjs.pruebaCode.GDUI_9595ScoreObjects1.length = 0;
gdjs.pruebaCode.GDUI_9595ScoreObjects2.length = 0;
gdjs.pruebaCode.GDLeftArrowRoundButtonObjects1.length = 0;
gdjs.pruebaCode.GDLeftArrowRoundButtonObjects2.length = 0;
gdjs.pruebaCode.GDRightArrowRoundButtonObjects1.length = 0;
gdjs.pruebaCode.GDRightArrowRoundButtonObjects2.length = 0;
gdjs.pruebaCode.GDTopArrowRoundButtonObjects1.length = 0;
gdjs.pruebaCode.GDTopArrowRoundButtonObjects2.length = 0;
gdjs.pruebaCode.GDPerso1Objects1.length = 0;
gdjs.pruebaCode.GDPerso1Objects2.length = 0;
gdjs.pruebaCode.GDskeleton1Objects1.length = 0;
gdjs.pruebaCode.GDskeleton1Objects2.length = 0;
gdjs.pruebaCode.GDskeleton2Objects1.length = 0;
gdjs.pruebaCode.GDskeleton2Objects2.length = 0;
gdjs.pruebaCode.GDvampireObjects1.length = 0;
gdjs.pruebaCode.GDvampireObjects2.length = 0;
gdjs.pruebaCode.GDSoldierObjects1.length = 0;
gdjs.pruebaCode.GDSoldierObjects2.length = 0;
gdjs.pruebaCode.GDpoltal_9595n2Objects1.length = 0;
gdjs.pruebaCode.GDpoltal_9595n2Objects2.length = 0;
gdjs.pruebaCode.GDTilemap_9595LevelObjects1.length = 0;
gdjs.pruebaCode.GDTilemap_9595LevelObjects2.length = 0;
gdjs.pruebaCode.GDPlayerObjects1.length = 0;
gdjs.pruebaCode.GDPlayerObjects2.length = 0;
gdjs.pruebaCode.GDEnemyObjects1.length = 0;
gdjs.pruebaCode.GDEnemyObjects2.length = 0;
gdjs.pruebaCode.GDCoinObjects1.length = 0;
gdjs.pruebaCode.GDCoinObjects2.length = 0;
gdjs.pruebaCode.GDBackgroundObjects1.length = 0;
gdjs.pruebaCode.GDBackgroundObjects2.length = 0;
gdjs.pruebaCode.GDskeleton1Objects1.length = 0;
gdjs.pruebaCode.GDskeleton1Objects2.length = 0;
gdjs.pruebaCode.GDvampireObjects1.length = 0;
gdjs.pruebaCode.GDvampireObjects2.length = 0;
gdjs.pruebaCode.GDskeleton2Objects1.length = 0;
gdjs.pruebaCode.GDskeleton2Objects2.length = 0;
gdjs.pruebaCode.GDSoldierObjects1.length = 0;
gdjs.pruebaCode.GDSoldierObjects2.length = 0;
gdjs.pruebaCode.GDpoltal_9595n2Objects1.length = 0;
gdjs.pruebaCode.GDpoltal_9595n2Objects2.length = 0;
gdjs.pruebaCode.GDBoton_9595JugarObjects1.length = 0;
gdjs.pruebaCode.GDBoton_9595JugarObjects2.length = 0;
gdjs.pruebaCode.GDDiamon2Objects1.length = 0;
gdjs.pruebaCode.GDDiamon2Objects2.length = 0;
gdjs.pruebaCode.GDDiamon3Objects1.length = 0;
gdjs.pruebaCode.GDDiamon3Objects2.length = 0;
gdjs.pruebaCode.GDDiamon4Objects1.length = 0;
gdjs.pruebaCode.GDDiamon4Objects2.length = 0;
gdjs.pruebaCode.GDknight_9595staticObjects1.length = 0;
gdjs.pruebaCode.GDknight_9595staticObjects2.length = 0;
gdjs.pruebaCode.GDsoldier_9595staticObjects1.length = 0;
gdjs.pruebaCode.GDsoldier_9595staticObjects2.length = 0;
gdjs.pruebaCode.GDLogo_9595UTOMObjects1.length = 0;
gdjs.pruebaCode.GDLogo_9595UTOMObjects2.length = 0;


return;

}

gdjs['pruebaCode'] = gdjs.pruebaCode;

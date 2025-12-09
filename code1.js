gdjs.Nivel2Code = {};
gdjs.Nivel2Code.localVariables = [];
gdjs.Nivel2Code.idToCallbackMap = new Map();
gdjs.Nivel2Code.GDBoundaryObjects1_1final = [];

gdjs.Nivel2Code.GDEnemyObjects1_1final = [];

gdjs.Nivel2Code.GDPlayerObjects1_1final = [];

gdjs.Nivel2Code.GDskeleton1Objects1_1final = [];

gdjs.Nivel2Code.GDskeleton2Objects1_1final = [];

gdjs.Nivel2Code.GDPlayerObjects1= [];
gdjs.Nivel2Code.GDPlayerObjects2= [];
gdjs.Nivel2Code.GDPlatform_9595BridgeObjects1= [];
gdjs.Nivel2Code.GDPlatform_9595BridgeObjects2= [];
gdjs.Nivel2Code.GDPlatform_9595MovingObjects1= [];
gdjs.Nivel2Code.GDPlatform_9595MovingObjects2= [];
gdjs.Nivel2Code.GDCoinObjects1= [];
gdjs.Nivel2Code.GDCoinObjects2= [];
gdjs.Nivel2Code.GDEnemyObjects1= [];
gdjs.Nivel2Code.GDEnemyObjects2= [];
gdjs.Nivel2Code.GDBoundaryObjects1= [];
gdjs.Nivel2Code.GDBoundaryObjects2= [];
gdjs.Nivel2Code.GDTutorialObjects1= [];
gdjs.Nivel2Code.GDTutorialObjects2= [];
gdjs.Nivel2Code.GDUI_9595ScoreObjects1= [];
gdjs.Nivel2Code.GDUI_9595ScoreObjects2= [];
gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects1= [];
gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects2= [];
gdjs.Nivel2Code.GDRightArrowRoundButtonObjects1= [];
gdjs.Nivel2Code.GDRightArrowRoundButtonObjects2= [];
gdjs.Nivel2Code.GDTopArrowRoundButtonObjects1= [];
gdjs.Nivel2Code.GDTopArrowRoundButtonObjects2= [];
gdjs.Nivel2Code.GDTilemap_9595LevelObjects1= [];
gdjs.Nivel2Code.GDTilemap_9595LevelObjects2= [];
gdjs.Nivel2Code.GDBackgroundObjects1= [];
gdjs.Nivel2Code.GDBackgroundObjects2= [];
gdjs.Nivel2Code.GDPerso1Objects1= [];
gdjs.Nivel2Code.GDPerso1Objects2= [];
gdjs.Nivel2Code.GDpoltal_9595n2Objects1= [];
gdjs.Nivel2Code.GDpoltal_9595n2Objects2= [];
gdjs.Nivel2Code.GDPlayerObjects1= [];
gdjs.Nivel2Code.GDPlayerObjects2= [];
gdjs.Nivel2Code.GDEnemyObjects1= [];
gdjs.Nivel2Code.GDEnemyObjects2= [];
gdjs.Nivel2Code.GDCoinObjects1= [];
gdjs.Nivel2Code.GDCoinObjects2= [];
gdjs.Nivel2Code.GDBackgroundObjects1= [];
gdjs.Nivel2Code.GDBackgroundObjects2= [];
gdjs.Nivel2Code.GDskeleton1Objects1= [];
gdjs.Nivel2Code.GDskeleton1Objects2= [];
gdjs.Nivel2Code.GDvampireObjects1= [];
gdjs.Nivel2Code.GDvampireObjects2= [];
gdjs.Nivel2Code.GDskeleton2Objects1= [];
gdjs.Nivel2Code.GDskeleton2Objects2= [];
gdjs.Nivel2Code.GDSoldierObjects1= [];
gdjs.Nivel2Code.GDSoldierObjects2= [];
gdjs.Nivel2Code.GDpoltal_9595n2Objects1= [];
gdjs.Nivel2Code.GDpoltal_9595n2Objects2= [];
gdjs.Nivel2Code.GDBoton_9595JugarObjects1= [];
gdjs.Nivel2Code.GDBoton_9595JugarObjects2= [];
gdjs.Nivel2Code.GDDiamon2Objects1= [];
gdjs.Nivel2Code.GDDiamon2Objects2= [];
gdjs.Nivel2Code.GDDiamon3Objects1= [];
gdjs.Nivel2Code.GDDiamon3Objects2= [];
gdjs.Nivel2Code.GDDiamon4Objects1= [];
gdjs.Nivel2Code.GDDiamon4Objects2= [];
gdjs.Nivel2Code.GDknight_9595staticObjects1= [];
gdjs.Nivel2Code.GDknight_9595staticObjects2= [];
gdjs.Nivel2Code.GDsoldier_9595staticObjects1= [];
gdjs.Nivel2Code.GDsoldier_9595staticObjects2= [];
gdjs.Nivel2Code.GDLogo_9595UTOMObjects1= [];
gdjs.Nivel2Code.GDLogo_9595UTOMObjects2= [];


gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Nivel2Code.GDPlayerObjects1});
gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDCoinObjects1Objects = Hashtable.newFrom({"Coin": gdjs.Nivel2Code.GDCoinObjects1});
gdjs.Nivel2Code.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.Nivel2Code.GDEnemyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.Nivel2Code.GDTilemap_9595LevelObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.Nivel2Code.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDEnemyObjects1[0].getPointX("Checker")), (( gdjs.Nivel2Code.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDEnemyObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[k] = gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDEnemyObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.Nivel2Code.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.Nivel2Code.GDEnemyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.Nivel2Code.GDTilemap_9595LevelObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.Nivel2Code.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDEnemyObjects1[0].getPointX("Checker")), (( gdjs.Nivel2Code.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDEnemyObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[k] = gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDEnemyObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Nivel2Code.GDPlayerObjects2});
gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.Nivel2Code.GDEnemyObjects2});
gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Nivel2Code.GDPlayerObjects2});
gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDskeleton1Objects2Objects = Hashtable.newFrom({"skeleton1": gdjs.Nivel2Code.GDskeleton1Objects2});
gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Nivel2Code.GDPlayerObjects2});
gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDskeleton2Objects2Objects = Hashtable.newFrom({"skeleton2": gdjs.Nivel2Code.GDskeleton2Objects2});
gdjs.Nivel2Code.asyncCallback19912852 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Nivel2Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Nivel2", false);
}
gdjs.Nivel2Code.localVariables.length = 0;
}
gdjs.Nivel2Code.idToCallbackMap.set(19912852, gdjs.Nivel2Code.asyncCallback19912852);
gdjs.Nivel2Code.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Nivel2Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Nivel2Code.asyncCallback19912852(runtimeScene, asyncObjectsList)), 19912852, asyncObjectsList);
}
}

}


};gdjs.Nivel2Code.eventsList3 = function(runtimeScene) {

};gdjs.Nivel2Code.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.Nivel2Code.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.Nivel2Code.GDskeleton2Objects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.Nivel2Code.GDskeleton2Objects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDskeleton2Objects1[0].getPointX("Checker")), (( gdjs.Nivel2Code.GDskeleton2Objects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDskeleton2Objects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[k] = gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDskeleton2Objects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDskeleton2Objects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDskeleton2Objects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.Nivel2Code.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.Nivel2Code.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.Nivel2Code.GDskeleton2Objects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.Nivel2Code.GDskeleton2Objects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDskeleton2Objects1[0].getPointX("Checker")), (( gdjs.Nivel2Code.GDskeleton2Objects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDskeleton2Objects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[k] = gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDskeleton2Objects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDskeleton2Objects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDskeleton2Objects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.Nivel2Code.eventsList6 = function(runtimeScene) {

};gdjs.Nivel2Code.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.Nivel2Code.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.Nivel2Code.GDskeleton1Objects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.Nivel2Code.GDskeleton1Objects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDskeleton1Objects1[0].getPointX("Checker")), (( gdjs.Nivel2Code.GDskeleton1Objects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDskeleton1Objects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[k] = gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDskeleton1Objects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDskeleton1Objects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDskeleton1Objects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.Nivel2Code.eventsList8 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.Nivel2Code.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.Nivel2Code.GDskeleton1Objects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.Nivel2Code.GDskeleton1Objects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDskeleton1Objects1[0].getPointX("Checker")), (( gdjs.Nivel2Code.GDskeleton1Objects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDskeleton1Objects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[k] = gdjs.Nivel2Code.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDskeleton1Objects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDskeleton1Objects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDskeleton1Objects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.Nivel2Code.eventsList9 = function(runtimeScene) {

};gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Nivel2Code.GDPlayerObjects1});
gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDpoltal_95959595n2Objects1Objects = Hashtable.newFrom({"poltal_n2": gdjs.Nivel2Code.GDpoltal_9595n2Objects1});
gdjs.Nivel2Code.eventsList10 = function(runtimeScene) {

};gdjs.Nivel2Code.eventsList11 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects1);
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 4, "", 0);
}
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.Nivel2Code.GDPlayerObjects1.length !== 0 ? gdjs.Nivel2Code.GDPlayerObjects1[0] : null), true, "", 0);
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
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.Nivel2Code.GDBoundaryObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects1);
{gdjs.evtTools.camera.clampCamera(runtimeScene, (( gdjs.Nivel2Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDPlayerObjects1[0].getPointX("")) - 1000, (( gdjs.Nivel2Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDPlayerObjects1[0].getPointY("")) - 1000, (( gdjs.Nivel2Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDPlayerObjects1[0].getPointX("")) + 1000, (( gdjs.Nivel2Code.GDBoundaryObjects1.length === 0 ) ? 0 :gdjs.Nivel2Code.GDBoundaryObjects1[0].getPointY("")), "", 0);
}
}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs.Nivel2Code.GDCoinObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDPlayerObjects1Objects, gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDCoinObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDCoinObjects1 */
gdjs.copyArray(runtimeScene.getObjects("UI_Score"), gdjs.Nivel2Code.GDUI_9595ScoreObjects1);
{for(var i = 0, len = gdjs.Nivel2Code.GDCoinObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDCoinObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).add(1);
}
{for(var i = 0, len = gdjs.Nivel2Code.GDUI_9595ScoreObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDUI_9595ScoreObjects1[i].getBehavior("Text").setText("Score: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "coin.wav", false, 50, 1);
}
}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Nivel2Code.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDEnemyObjects1.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDEnemyObjects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDEnemyObjects1[k] = gdjs.Nivel2Code.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDEnemyObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.Nivel2Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Nivel2Code.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDEnemyObjects1.length;i<l;++i) {
    if ( !(gdjs.Nivel2Code.GDEnemyObjects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDEnemyObjects1[k] = gdjs.Nivel2Code.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDEnemyObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.Nivel2Code.eventsList1(runtimeScene);} //End of subevents
}

}


{



}


{

gdjs.Nivel2Code.GDBoundaryObjects1.length = 0;

gdjs.Nivel2Code.GDEnemyObjects1.length = 0;

gdjs.Nivel2Code.GDPlayerObjects1.length = 0;

gdjs.Nivel2Code.GDskeleton1Objects1.length = 0;

gdjs.Nivel2Code.GDskeleton2Objects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.Nivel2Code.GDBoundaryObjects1_1final.length = 0;
gdjs.Nivel2Code.GDEnemyObjects1_1final.length = 0;
gdjs.Nivel2Code.GDPlayerObjects1_1final.length = 0;
gdjs.Nivel2Code.GDskeleton1Objects1_1final.length = 0;
gdjs.Nivel2Code.GDskeleton2Objects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Nivel2Code.GDEnemyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDPlayerObjects2Objects, gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDEnemyObjects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Nivel2Code.GDEnemyObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel2Code.GDEnemyObjects1_1final.indexOf(gdjs.Nivel2Code.GDEnemyObjects2[j]) === -1 )
            gdjs.Nivel2Code.GDEnemyObjects1_1final.push(gdjs.Nivel2Code.GDEnemyObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Nivel2Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel2Code.GDPlayerObjects1_1final.indexOf(gdjs.Nivel2Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Nivel2Code.GDPlayerObjects1_1final.push(gdjs.Nivel2Code.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.Nivel2Code.GDBoundaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects2);
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDPlayerObjects2[i].getY() > (( gdjs.Nivel2Code.GDBoundaryObjects2.length === 0 ) ? 0 :gdjs.Nivel2Code.GDBoundaryObjects2[0].getPointY("")) ) {
        isConditionTrue_1 = true;
        gdjs.Nivel2Code.GDPlayerObjects2[k] = gdjs.Nivel2Code.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Nivel2Code.GDBoundaryObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel2Code.GDBoundaryObjects1_1final.indexOf(gdjs.Nivel2Code.GDBoundaryObjects2[j]) === -1 )
            gdjs.Nivel2Code.GDBoundaryObjects1_1final.push(gdjs.Nivel2Code.GDBoundaryObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Nivel2Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel2Code.GDPlayerObjects1_1final.indexOf(gdjs.Nivel2Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Nivel2Code.GDPlayerObjects1_1final.push(gdjs.Nivel2Code.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects2);
gdjs.copyArray(runtimeScene.getObjects("skeleton1"), gdjs.Nivel2Code.GDskeleton1Objects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDPlayerObjects2Objects, gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDskeleton1Objects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Nivel2Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel2Code.GDPlayerObjects1_1final.indexOf(gdjs.Nivel2Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Nivel2Code.GDPlayerObjects1_1final.push(gdjs.Nivel2Code.GDPlayerObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Nivel2Code.GDskeleton1Objects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel2Code.GDskeleton1Objects1_1final.indexOf(gdjs.Nivel2Code.GDskeleton1Objects2[j]) === -1 )
            gdjs.Nivel2Code.GDskeleton1Objects1_1final.push(gdjs.Nivel2Code.GDskeleton1Objects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.Nivel2Code.GDBoundaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects2);
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDPlayerObjects2[i].getY() > (( gdjs.Nivel2Code.GDBoundaryObjects2.length === 0 ) ? 0 :gdjs.Nivel2Code.GDBoundaryObjects2[0].getPointY("")) ) {
        isConditionTrue_1 = true;
        gdjs.Nivel2Code.GDPlayerObjects2[k] = gdjs.Nivel2Code.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Nivel2Code.GDBoundaryObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel2Code.GDBoundaryObjects1_1final.indexOf(gdjs.Nivel2Code.GDBoundaryObjects2[j]) === -1 )
            gdjs.Nivel2Code.GDBoundaryObjects1_1final.push(gdjs.Nivel2Code.GDBoundaryObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Nivel2Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel2Code.GDPlayerObjects1_1final.indexOf(gdjs.Nivel2Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Nivel2Code.GDPlayerObjects1_1final.push(gdjs.Nivel2Code.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects2);
gdjs.copyArray(runtimeScene.getObjects("skeleton2"), gdjs.Nivel2Code.GDskeleton2Objects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDPlayerObjects2Objects, gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDskeleton2Objects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Nivel2Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel2Code.GDPlayerObjects1_1final.indexOf(gdjs.Nivel2Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Nivel2Code.GDPlayerObjects1_1final.push(gdjs.Nivel2Code.GDPlayerObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Nivel2Code.GDskeleton2Objects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel2Code.GDskeleton2Objects1_1final.indexOf(gdjs.Nivel2Code.GDskeleton2Objects2[j]) === -1 )
            gdjs.Nivel2Code.GDskeleton2Objects1_1final.push(gdjs.Nivel2Code.GDskeleton2Objects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.Nivel2Code.GDBoundaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects2);
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDPlayerObjects2[i].getY() > (( gdjs.Nivel2Code.GDBoundaryObjects2.length === 0 ) ? 0 :gdjs.Nivel2Code.GDBoundaryObjects2[0].getPointY("")) ) {
        isConditionTrue_1 = true;
        gdjs.Nivel2Code.GDPlayerObjects2[k] = gdjs.Nivel2Code.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Nivel2Code.GDBoundaryObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel2Code.GDBoundaryObjects1_1final.indexOf(gdjs.Nivel2Code.GDBoundaryObjects2[j]) === -1 )
            gdjs.Nivel2Code.GDBoundaryObjects1_1final.push(gdjs.Nivel2Code.GDBoundaryObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Nivel2Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel2Code.GDPlayerObjects1_1final.indexOf(gdjs.Nivel2Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Nivel2Code.GDPlayerObjects1_1final.push(gdjs.Nivel2Code.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Nivel2Code.GDBoundaryObjects1_1final, gdjs.Nivel2Code.GDBoundaryObjects1);
gdjs.copyArray(gdjs.Nivel2Code.GDEnemyObjects1_1final, gdjs.Nivel2Code.GDEnemyObjects1);
gdjs.copyArray(gdjs.Nivel2Code.GDPlayerObjects1_1final, gdjs.Nivel2Code.GDPlayerObjects1);
gdjs.copyArray(gdjs.Nivel2Code.GDskeleton1Objects1_1final, gdjs.Nivel2Code.GDskeleton1Objects1);
gdjs.copyArray(gdjs.Nivel2Code.GDskeleton2Objects1_1final, gdjs.Nivel2Code.GDskeleton2Objects1);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Death");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDPlayerObjects1[i].getBehavior("Animation").getAnimationName() == "Death" ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDPlayerObjects1[k] = gdjs.Nivel2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(19912420);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDPlayerObjects1 */
{gdjs.evtTools.sound.playSound(runtimeScene, "hurt.wav", false, 50, 1);
}
{for(var i = 0, len = gdjs.Nivel2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDPlayerObjects1[i].activateBehavior("PlatformerObject", false);
}
}

{ //Subevents
gdjs.Nivel2Code.eventsList2(runtimeScene);} //End of subevents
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
gdjs.copyArray(runtimeScene.getObjects("LeftArrowRoundButton"), gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("RightArrowRoundButton"), gdjs.Nivel2Code.GDRightArrowRoundButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("TopArrowRoundButton"), gdjs.Nivel2Code.GDTopArrowRoundButtonObjects1);
{for(var i = 0, len = gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.Nivel2Code.GDRightArrowRoundButtonObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDRightArrowRoundButtonObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.Nivel2Code.GDTopArrowRoundButtonObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDTopArrowRoundButtonObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LeftArrowRoundButton"), gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects1.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects1[k] = gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Nivel2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateControl("Left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("RightArrowRoundButton"), gdjs.Nivel2Code.GDRightArrowRoundButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDRightArrowRoundButtonObjects1.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDRightArrowRoundButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDRightArrowRoundButtonObjects1[k] = gdjs.Nivel2Code.GDRightArrowRoundButtonObjects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDRightArrowRoundButtonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Nivel2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateControl("Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TopArrowRoundButton"), gdjs.Nivel2Code.GDTopArrowRoundButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDTopArrowRoundButtonObjects1.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDTopArrowRoundButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDTopArrowRoundButtonObjects1[k] = gdjs.Nivel2Code.GDTopArrowRoundButtonObjects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDTopArrowRoundButtonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Nivel2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateControl("Jump");
}
}
}

}


{


gdjs.Nivel2Code.eventsList3(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("skeleton2"), gdjs.Nivel2Code.GDskeleton2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDskeleton2Objects1.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDskeleton2Objects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDskeleton2Objects1[k] = gdjs.Nivel2Code.GDskeleton2Objects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDskeleton2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDskeleton2Objects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDskeleton2Objects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDskeleton2Objects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.Nivel2Code.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("skeleton2"), gdjs.Nivel2Code.GDskeleton2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDskeleton2Objects1.length;i<l;++i) {
    if ( !(gdjs.Nivel2Code.GDskeleton2Objects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDskeleton2Objects1[k] = gdjs.Nivel2Code.GDskeleton2Objects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDskeleton2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDskeleton2Objects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDskeleton2Objects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDskeleton2Objects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.Nivel2Code.eventsList5(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


gdjs.Nivel2Code.eventsList6(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("skeleton1"), gdjs.Nivel2Code.GDskeleton1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDskeleton1Objects1.length;i<l;++i) {
    if ( gdjs.Nivel2Code.GDskeleton1Objects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDskeleton1Objects1[k] = gdjs.Nivel2Code.GDskeleton1Objects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDskeleton1Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDskeleton1Objects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDskeleton1Objects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDskeleton1Objects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.Nivel2Code.eventsList7(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("skeleton1"), gdjs.Nivel2Code.GDskeleton1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel2Code.GDskeleton1Objects1.length;i<l;++i) {
    if ( !(gdjs.Nivel2Code.GDskeleton1Objects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel2Code.GDskeleton1Objects1[k] = gdjs.Nivel2Code.GDskeleton1Objects1[i];
        ++k;
    }
}
gdjs.Nivel2Code.GDskeleton1Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDskeleton1Objects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDskeleton1Objects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDskeleton1Objects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.Nivel2Code.eventsList8(runtimeScene);} //End of subevents
}

}


{


gdjs.Nivel2Code.eventsList9(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("poltal_n2"), gdjs.Nivel2Code.GDpoltal_9595n2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 11);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDPlayerObjects1Objects, gdjs.Nivel2Code.mapOfGDgdjs_9546Nivel2Code_9546GDpoltal_95959595n2Objects1Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel2Code.GDpoltal_9595n2Objects1 */
{for(var i = 0, len = gdjs.Nivel2Code.GDpoltal_9595n2Objects1.length ;i < len;++i) {
    gdjs.Nivel2Code.GDpoltal_9595n2Objects1[i].getBehavior("Animation").setAnimationName("portal_giro");
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "PantallaFinal", false);
}
}

}


{


gdjs.Nivel2Code.eventsList10(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Escape");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Pausa");
}
}

}


};

gdjs.Nivel2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Nivel2Code.GDPlayerObjects1.length = 0;
gdjs.Nivel2Code.GDPlayerObjects2.length = 0;
gdjs.Nivel2Code.GDPlatform_9595BridgeObjects1.length = 0;
gdjs.Nivel2Code.GDPlatform_9595BridgeObjects2.length = 0;
gdjs.Nivel2Code.GDPlatform_9595MovingObjects1.length = 0;
gdjs.Nivel2Code.GDPlatform_9595MovingObjects2.length = 0;
gdjs.Nivel2Code.GDCoinObjects1.length = 0;
gdjs.Nivel2Code.GDCoinObjects2.length = 0;
gdjs.Nivel2Code.GDEnemyObjects1.length = 0;
gdjs.Nivel2Code.GDEnemyObjects2.length = 0;
gdjs.Nivel2Code.GDBoundaryObjects1.length = 0;
gdjs.Nivel2Code.GDBoundaryObjects2.length = 0;
gdjs.Nivel2Code.GDTutorialObjects1.length = 0;
gdjs.Nivel2Code.GDTutorialObjects2.length = 0;
gdjs.Nivel2Code.GDUI_9595ScoreObjects1.length = 0;
gdjs.Nivel2Code.GDUI_9595ScoreObjects2.length = 0;
gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects1.length = 0;
gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects2.length = 0;
gdjs.Nivel2Code.GDRightArrowRoundButtonObjects1.length = 0;
gdjs.Nivel2Code.GDRightArrowRoundButtonObjects2.length = 0;
gdjs.Nivel2Code.GDTopArrowRoundButtonObjects1.length = 0;
gdjs.Nivel2Code.GDTopArrowRoundButtonObjects2.length = 0;
gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length = 0;
gdjs.Nivel2Code.GDTilemap_9595LevelObjects2.length = 0;
gdjs.Nivel2Code.GDBackgroundObjects1.length = 0;
gdjs.Nivel2Code.GDBackgroundObjects2.length = 0;
gdjs.Nivel2Code.GDPerso1Objects1.length = 0;
gdjs.Nivel2Code.GDPerso1Objects2.length = 0;
gdjs.Nivel2Code.GDpoltal_9595n2Objects1.length = 0;
gdjs.Nivel2Code.GDpoltal_9595n2Objects2.length = 0;
gdjs.Nivel2Code.GDPlayerObjects1.length = 0;
gdjs.Nivel2Code.GDPlayerObjects2.length = 0;
gdjs.Nivel2Code.GDEnemyObjects1.length = 0;
gdjs.Nivel2Code.GDEnemyObjects2.length = 0;
gdjs.Nivel2Code.GDCoinObjects1.length = 0;
gdjs.Nivel2Code.GDCoinObjects2.length = 0;
gdjs.Nivel2Code.GDBackgroundObjects1.length = 0;
gdjs.Nivel2Code.GDBackgroundObjects2.length = 0;
gdjs.Nivel2Code.GDskeleton1Objects1.length = 0;
gdjs.Nivel2Code.GDskeleton1Objects2.length = 0;
gdjs.Nivel2Code.GDvampireObjects1.length = 0;
gdjs.Nivel2Code.GDvampireObjects2.length = 0;
gdjs.Nivel2Code.GDskeleton2Objects1.length = 0;
gdjs.Nivel2Code.GDskeleton2Objects2.length = 0;
gdjs.Nivel2Code.GDSoldierObjects1.length = 0;
gdjs.Nivel2Code.GDSoldierObjects2.length = 0;
gdjs.Nivel2Code.GDpoltal_9595n2Objects1.length = 0;
gdjs.Nivel2Code.GDpoltal_9595n2Objects2.length = 0;
gdjs.Nivel2Code.GDBoton_9595JugarObjects1.length = 0;
gdjs.Nivel2Code.GDBoton_9595JugarObjects2.length = 0;
gdjs.Nivel2Code.GDDiamon2Objects1.length = 0;
gdjs.Nivel2Code.GDDiamon2Objects2.length = 0;
gdjs.Nivel2Code.GDDiamon3Objects1.length = 0;
gdjs.Nivel2Code.GDDiamon3Objects2.length = 0;
gdjs.Nivel2Code.GDDiamon4Objects1.length = 0;
gdjs.Nivel2Code.GDDiamon4Objects2.length = 0;
gdjs.Nivel2Code.GDknight_9595staticObjects1.length = 0;
gdjs.Nivel2Code.GDknight_9595staticObjects2.length = 0;
gdjs.Nivel2Code.GDsoldier_9595staticObjects1.length = 0;
gdjs.Nivel2Code.GDsoldier_9595staticObjects2.length = 0;
gdjs.Nivel2Code.GDLogo_9595UTOMObjects1.length = 0;
gdjs.Nivel2Code.GDLogo_9595UTOMObjects2.length = 0;

gdjs.Nivel2Code.eventsList11(runtimeScene);
gdjs.Nivel2Code.GDPlayerObjects1.length = 0;
gdjs.Nivel2Code.GDPlayerObjects2.length = 0;
gdjs.Nivel2Code.GDPlatform_9595BridgeObjects1.length = 0;
gdjs.Nivel2Code.GDPlatform_9595BridgeObjects2.length = 0;
gdjs.Nivel2Code.GDPlatform_9595MovingObjects1.length = 0;
gdjs.Nivel2Code.GDPlatform_9595MovingObjects2.length = 0;
gdjs.Nivel2Code.GDCoinObjects1.length = 0;
gdjs.Nivel2Code.GDCoinObjects2.length = 0;
gdjs.Nivel2Code.GDEnemyObjects1.length = 0;
gdjs.Nivel2Code.GDEnemyObjects2.length = 0;
gdjs.Nivel2Code.GDBoundaryObjects1.length = 0;
gdjs.Nivel2Code.GDBoundaryObjects2.length = 0;
gdjs.Nivel2Code.GDTutorialObjects1.length = 0;
gdjs.Nivel2Code.GDTutorialObjects2.length = 0;
gdjs.Nivel2Code.GDUI_9595ScoreObjects1.length = 0;
gdjs.Nivel2Code.GDUI_9595ScoreObjects2.length = 0;
gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects1.length = 0;
gdjs.Nivel2Code.GDLeftArrowRoundButtonObjects2.length = 0;
gdjs.Nivel2Code.GDRightArrowRoundButtonObjects1.length = 0;
gdjs.Nivel2Code.GDRightArrowRoundButtonObjects2.length = 0;
gdjs.Nivel2Code.GDTopArrowRoundButtonObjects1.length = 0;
gdjs.Nivel2Code.GDTopArrowRoundButtonObjects2.length = 0;
gdjs.Nivel2Code.GDTilemap_9595LevelObjects1.length = 0;
gdjs.Nivel2Code.GDTilemap_9595LevelObjects2.length = 0;
gdjs.Nivel2Code.GDBackgroundObjects1.length = 0;
gdjs.Nivel2Code.GDBackgroundObjects2.length = 0;
gdjs.Nivel2Code.GDPerso1Objects1.length = 0;
gdjs.Nivel2Code.GDPerso1Objects2.length = 0;
gdjs.Nivel2Code.GDpoltal_9595n2Objects1.length = 0;
gdjs.Nivel2Code.GDpoltal_9595n2Objects2.length = 0;
gdjs.Nivel2Code.GDPlayerObjects1.length = 0;
gdjs.Nivel2Code.GDPlayerObjects2.length = 0;
gdjs.Nivel2Code.GDEnemyObjects1.length = 0;
gdjs.Nivel2Code.GDEnemyObjects2.length = 0;
gdjs.Nivel2Code.GDCoinObjects1.length = 0;
gdjs.Nivel2Code.GDCoinObjects2.length = 0;
gdjs.Nivel2Code.GDBackgroundObjects1.length = 0;
gdjs.Nivel2Code.GDBackgroundObjects2.length = 0;
gdjs.Nivel2Code.GDskeleton1Objects1.length = 0;
gdjs.Nivel2Code.GDskeleton1Objects2.length = 0;
gdjs.Nivel2Code.GDvampireObjects1.length = 0;
gdjs.Nivel2Code.GDvampireObjects2.length = 0;
gdjs.Nivel2Code.GDskeleton2Objects1.length = 0;
gdjs.Nivel2Code.GDskeleton2Objects2.length = 0;
gdjs.Nivel2Code.GDSoldierObjects1.length = 0;
gdjs.Nivel2Code.GDSoldierObjects2.length = 0;
gdjs.Nivel2Code.GDpoltal_9595n2Objects1.length = 0;
gdjs.Nivel2Code.GDpoltal_9595n2Objects2.length = 0;
gdjs.Nivel2Code.GDBoton_9595JugarObjects1.length = 0;
gdjs.Nivel2Code.GDBoton_9595JugarObjects2.length = 0;
gdjs.Nivel2Code.GDDiamon2Objects1.length = 0;
gdjs.Nivel2Code.GDDiamon2Objects2.length = 0;
gdjs.Nivel2Code.GDDiamon3Objects1.length = 0;
gdjs.Nivel2Code.GDDiamon3Objects2.length = 0;
gdjs.Nivel2Code.GDDiamon4Objects1.length = 0;
gdjs.Nivel2Code.GDDiamon4Objects2.length = 0;
gdjs.Nivel2Code.GDknight_9595staticObjects1.length = 0;
gdjs.Nivel2Code.GDknight_9595staticObjects2.length = 0;
gdjs.Nivel2Code.GDsoldier_9595staticObjects1.length = 0;
gdjs.Nivel2Code.GDsoldier_9595staticObjects2.length = 0;
gdjs.Nivel2Code.GDLogo_9595UTOMObjects1.length = 0;
gdjs.Nivel2Code.GDLogo_9595UTOMObjects2.length = 0;


return;

}

gdjs['Nivel2Code'] = gdjs.Nivel2Code;

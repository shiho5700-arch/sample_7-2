import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { TransformControls } from "three/addons/controls/TransformControls.js";

// シーン、カメラ、レンダラーを作成
let scene = new THREE.Scene();
let camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
let renderer = new THREE.WebGLRenderer();
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0xfff8e1);
document.body.appendChild(renderer.domElement);

// カメラの位置を設定
camera.position.set(5, 5, 5);
camera.lookAt(0, 0, 0);

// OrbitControlsを追加​
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

window.addEventListener("keydown", (event) => {
 
    if (event.key === "g") {
        transformControls.setMode("translate");
    }
 
    if (event.key === "r") {
        transformControls.setMode("rotate");
    }
 
});
 
controls.enableDamping = true;
controls.dampingFactor = 0.05;


// ライトを追加
const light = new THREE.PointLight(0xffffff, 5, 50);
light.position.set(3, 3, 3);
scene.add(light);
// 環境光
const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.5
);
scene.add(ambientLight);

// 太陽光
const directionalLight =
    new THREE.DirectionalLight(
        0xffffff,
        2
    );

directionalLight.position.set(
    20,
    30,
    20
);

scene.add(directionalLight);

// 座標軸を表示
const axesHelper = new THREE.AxesHelper(20);
scene.add(axesHelper);
// グリッド
const gridHelper = new THREE.GridHelper(
    200,      // 広さ
    40,       // 分割数
    0x444444,
    0x999999
);

gridHelper.position.y = -0.1;
scene.add(gridHelper);


const editableObjects = [];



// Load sky panorama image
const skyTexture = new THREE.TextureLoader().load("images/sky.jpg");

skyTexture.colorSpace = THREE.SRGBColorSpace;

// Sky material
const skyMaterial = new THREE.MeshBasicMaterial({
  map: skyTexture,
  side: THREE.BackSide,
  depthWrite: false,
});

// Large cylinder surrounding the landscape
const skyGeometry = new THREE.CylinderGeometry(
  120, // Top radius
  120, // Bottom radius
  300, // Height
  64, // Radial segments
  1,
  true, // Open-ended cylinder
);

const sky = new THREE.Mesh(skyGeometry, skyMaterial);

// Raise the cylinder
sky.position.y = 100;

scene.add(sky);
//地面の設定
// Grassland
const grassGeometry = new THREE.PlaneGeometry(200, 200);

// Load grass texture
const grassTexture = new THREE.TextureLoader().load("images/grassland.jpg");

grassTexture.wrapS = THREE.RepeatWrapping;
grassTexture.wrapT = THREE.RepeatWrapping;

grassTexture.repeat.set(8, 8);

grassTexture.colorSpace = THREE.SRGBColorSpace;

// Grass material
const grassMaterial = new THREE.MeshStandardMaterial({
  map: grassTexture,
  roughness: 1,
});
const grassland = new THREE.Mesh(grassGeometry, grassMaterial);

// Lay the plane horizontally
grassland.rotation.x = -Math.PI / 2;

grassland.position.y = -1.7; // Adjust the height as needed

scene.add(grassland);


// River shape​
 const riverShape = new THREE.Shape();
 riverShape.moveTo(-50, 10);
 riverShape.bezierCurveTo( -30, 20, -20, 0, -5, 5 );
 riverShape.bezierCurveTo( 10, 10, 20, 25, 35, 15 );
 riverShape.bezierCurveTo( 45, 10, 50, 5, 55, 5 );
 riverShape.lineTo(55, -3);
 riverShape.bezierCurveTo( 35, 0, 20, 15, 5, -2 );
 riverShape.bezierCurveTo( -10, -15, -25, -8, -50, 2 );
 riverShape.closePath();

 // River geometry​
 const riverGeometry = new THREE.ShapeGeometry(riverShape);
 const riverMaterial = new THREE.MeshStandardMaterial({color: 0x45b9e8,roughness: 0.3,side: THREE.DoubleSide });
 const river = new THREE.Mesh( riverGeometry, riverMaterial );

 // Place the river horizontally ​
 river.rotation.x = -Math.PI / 2;//横に寝かせる​
 river.position.y = -1.6;//各員調整の事​

 scene.add(river);


// Railway bridge group
const bridge = new THREE.Group();

// Bridge deck
const deckGeometry = new THREE.BoxGeometry(16, 0.5, 5);
const deckMaterial = new THREE.MeshStandardMaterial({
  color: 0x795438,
});

const deck = new THREE.Mesh(deckGeometry, deckMaterial);
deck.position.y = 1.5;
bridge.add(deck);

// Bridge side rails
const railGeometry = new THREE.BoxGeometry(16, 0.8, 0.3);
const railMaterial = new THREE.MeshStandardMaterial({
  color: 0x573923,
});

const rail1 = new THREE.Mesh(railGeometry, railMaterial);
rail1.position.set(0, 2.0, -2.3);
bridge.add(rail1);

const rail2 = new THREE.Mesh(railGeometry, railMaterial);
rail2.position.set(0, 2.0, 2.3);
bridge.add(rail2);

// Bridge pillars
const pillarGeometry = new THREE.BoxGeometry(0.8, 2, 0.8);
const pillarMaterial = new THREE.MeshStandardMaterial({
  color: 0x8b8174,
});

for (let x = -6; x <= 6; x += 12) {
  for (let z = -1.5; z <= 1.5; z += 3) {
    const pillar = new THREE.Mesh(pillarGeometry, pillarMaterial);
    pillar.position.set(x, 0.5, z);
    bridge.add(pillar);
  }
}
scene.add(bridge);
bridge.scale.set(0.85, 1, 1)
bridge.position.set(-8.5, -3.3, 1.8);
bridge.rotation.y = THREE.MathUtils.degToRad(98);
bridge.userData.editable = true;
editableObjects.push(bridge);


const transformControls = new TransformControls( camera, renderer.domElement );
transformControls.showX = true;
transformControls.showY = true;
transformControls.showZ = true;
transformControls.setSpace("world");

scene.add(transformControls);
scene.add(transformControls.getHelper());
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
window.addEventListener("pointerdown", (event) => {

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    const intersects =
        raycaster.intersectObjects(
            editableObjects,
            true
        );

    if (intersects.length > 0) {

        let selectedObject =
            intersects[0].object;

        while (
            selectedObject.parent &&
            selectedObject.parent !== scene
        ) {
            selectedObject =
                selectedObject.parent;
        }

        transformControls.attach(
            selectedObject
        );

    } else {

        transformControls.detach();

    }
});

transformControls.addEventListener(
    "dragging-changed",
    function(event){
        controls.enabled =
            !event.value;
    }
);

transformControls.addEventListener(
    "mouseUp",
    function(){

        const obj = transformControls.object;

    if(obj){

    console.log(
        "Position:",
        obj.position.x.toFixed(1),
        obj.position.y.toFixed(1),
        obj.position.z.toFixed(1)
    );

    }

                console.log(
            "Rotation:",
            THREE.MathUtils.radToDeg(
                bridge.rotation.y
            ).toFixed(1)
        );

    }
);





// Hill material
const hillMaterial = new THREE.MeshStandardMaterial({
    color: 0x6b9b58,
    roughness: 1
});

// Hill 1
const hill1Geometry = new THREE.SphereGeometry(1, 24, 16);
const hill1 = new THREE.Mesh(hill1Geometry, hillMaterial);

hill1.userData.editable = true;
editableObjects.push(hill1);

hill1.scale.set(18, 7, 10);
hill1.position.set(-30, 3, -35);
scene.add(hill1);

// Hill 2
const hill2Geometry = new THREE.SphereGeometry(1, 24, 16);
const hill2 = new THREE.Mesh(hill2Geometry, hillMaterial);

hill2.userData.editable = true;
editableObjects.push(hill2);

hill2.scale.set(15, 6, 12);
hill2.position.set(5, 2, -42);
scene.add(hill2);

// Hill 3
const hill3Geometry = new THREE.SphereGeometry(1, 24, 16);
const hill3 = new THREE.Mesh(hill3Geometry, hillMaterial);

hill3.userData.editable = true;
editableObjects.push(hill3);

hill3.scale.set(20, 8, 12);
hill3.position.set(35, 4, -32);
scene.add(hill3);



const mountainMaterial = new THREE.MeshStandardMaterial({
    color: 0x668477,
    roughness: 1
});

// Mountain 1
const mountain1Geometry = new THREE.ConeGeometry(12, 22, 8);
const mountain1 = new THREE.Mesh(
    mountain1Geometry,
    mountainMaterial
);

mountain1.userData.editable = true;
editableObjects.push(mountain1);

mountain1.position.set(-25, 11, -55);
scene.add(mountain1);

// Mountain 2
const mountain2Geometry = new THREE.ConeGeometry(16, 28, 8);
const mountain2 = new THREE.Mesh(
    mountain2Geometry,
    mountainMaterial
);

mountain2.userData.editable = true;
editableObjects.push(mountain2);

mountain2.position.set(10, 14, -60);
scene.add(mountain2);

// Distant mountain range
const farMountainMaterial = new THREE.MeshStandardMaterial({
    color: 0x9bb9b0,
    roughness: 1
});

const farMountain1 = new THREE.Mesh(
    new THREE.ConeGeometry(25, 30, 8),
    farMountainMaterial
);

farMountain1.position.set(-35, 12, -90);
scene.add(farMountain1);

const farMountain2 = new THREE.Mesh(
    new THREE.ConeGeometry(30, 35, 8),
    farMountainMaterial
);

farMountain2.position.set(20, 14, -95);
scene.add(farMountain2);


// Tree group
function createTree(x, z, size) {

    const tree = new THREE.Group();

    // Trunk
    const trunkGeometry = new THREE.CylinderGeometry(
        0.4, 0.6, 3, 8
    );

    const trunkMaterial = new THREE.MeshStandardMaterial({
        color: 0x79502b
    });

    const trunk = new THREE.Mesh(
        trunkGeometry,
        trunkMaterial
    );

    trunk.position.y = 1.5;
    tree.add(trunk);

    // Leaves
    const leavesGeometry = new THREE.ConeGeometry(
        2, 5, 8
    );

    const leavesMaterial = new THREE.MeshStandardMaterial({
        color: 0x287a38
    });

    const leaves = new THREE.Mesh(
        leavesGeometry,
        leavesMaterial
    );

    leaves.position.y = 5;
    tree.add(leaves);

    // Tree position and size
    tree.position.set(x, -1.7, z);
    tree.scale.set(size, size, size);

    tree.userData.editable = true;
    editableObjects.push(tree);

    scene.add(tree);
}



// Trees around the railway
createTree(-18, -18, 1.5);
createTree(-15, 13, 1.2);
createTree(22, -20, 1.5);
createTree(28, 10, 1.3);
createTree(-35, 25, 1.8);
createTree(35, 30, 1.6);


// House group
const house = new THREE.Group();
// House body
const houseBodyGeometry = new THREE.BoxGeometry(6, 4, 5);
const houseBodyMaterial = new THREE.MeshStandardMaterial({
    color: 0xf2e5c9
});

const houseBody = new THREE.Mesh(
    houseBodyGeometry,
    houseBodyMaterial
);

houseBody.position.y = 2;
house.add(houseBody);
// Roof
const roofGeometry = new THREE.ConeGeometry(
    4.5, 3, 4
);

const roofMaterial = new THREE.MeshStandardMaterial({
    color: 0x9b4938
});

const roof = new THREE.Mesh(
    roofGeometry,
    roofMaterial
);

roof.rotation.y = Math.PI / 4;
roof.position.y = 5.5;
house.add(roof);
// House position
house.position.set(-10, -1.7, -20);

scene.add(house);



// Create a small railway station
function createStation(x, z, rotation) {
    const station = new THREE.Group();
    // Materials
    const platformMaterial = new THREE.MeshStandardMaterial({
        color: 0x999999
    });

    const wallMaterial = new THREE.MeshStandardMaterial({
        color: 0xf0dfbd
    });

    const roofMaterial = new THREE.MeshStandardMaterial({
        color: 0x65432d
    });

    const woodMaterial = new THREE.MeshStandardMaterial({
        color: 0x79502b
    });
    // Platform
    const platform = new THREE.Mesh(
        new THREE.BoxGeometry(16, 0.5, 5),
        platformMaterial
    );

    platform.position.y = 0.25;
    station.add(platform);
    // Station building
    const building = new THREE.Mesh(
        new THREE.BoxGeometry(6, 3, 4),
        wallMaterial
    );

    building.position.set(-3, 2, 0);
    station.add(building);

    // Roof
    const roof = new THREE.Mesh(
        new THREE.BoxGeometry(7, 0.4, 5),
        roofMaterial
    );

    roof.position.set(-3, 3.7, 0);
    station.add(roof);
    // Shelter posts
    for (let z = -2; z <= 2; z += 4) {

        const post = new THREE.Mesh(
            new THREE.BoxGeometry(0.25, 3, 0.25),
            woodMaterial
        );

        post.position.set(4, 1.75, z);
        station.add(post);
    }
    // Shelter roof
    const shelterRoof = new THREE.Mesh(
        new THREE.BoxGeometry(5, 0.3, 5),
        roofMaterial
    );

    shelterRoof.position.set(4, 3.3, 0);
    station.add(shelterRoof);
    // Station sign
    const sign = new THREE.Mesh(
        new THREE.BoxGeometry(3.5, 1, 0.2),
        woodMaterial
    );

    sign.position.set(0, 4.5, -2.2);
    station.add(sign);
    // Bench
    const bench = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 0.25, 0.7),
        woodMaterial
    );

    bench.position.set(4, 1, 0);
    station.add(bench);
    // Position and rotation
    station.position.set(x, -1.7, z);
    station.rotation.y = rotation;

    scene.add(station);

    return station;
}

const station = createStation(10, 12, Math.PI / 6);
station.userData.editable = true;
editableObjects.push(station);


function createDirtRoad(points, width) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p.x, 0, p.z)),
  );

  const roadMaterial = new THREE.MeshStandardMaterial({
    color: 0xad895f,
    roughness: 1,
    side: THREE.DoubleSide,
  });

  const roadPoints = curve.getPoints(50);
  const vertices = [];
  const indices = [];

  for (let i = 0; i < roadPoints.length; i++) {
    const point = roadPoints[i];
    const tangent = curve.getTangent(i / (roadPoints.length - 1));

    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

    const left = point.clone().addScaledVector(side, width / 2);
    const right = point.clone().addScaledVector(side, -width / 2);

    vertices.push(left.x, -1.58, left.z, right.x, -1.58, right.z);

    if (i < roadPoints.length - 1) {
      const n = i * 2;
      indices.push(n, n + 2, n + 1);
      indices.push(n + 1, n + 2, n + 3);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(vertices, 3),
  );
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const road = new THREE.Mesh(geometry, roadMaterial);
  scene.add(road);

  return road;
}

const road = createDirtRoad(
  [
    { x: 15, z: 25 },
    { x: 20, z: 28 },
    { x: 25, z: 25 },
    { x: 30, z: 20 },
    { x: 35, z: 22 },
    { x: 40, z: 28 },
    { x: 45, z: 30 },
  ],
  4,
);
road.userData.editable = true;
editableObjects.push(road);


// Create a wooden fence
function createFence(x, z, length, rotation) {
  const fence = new THREE.Group();

  const woodMaterial = new THREE.MeshStandardMaterial({
    color: 0x80552f,
  });

  // Number of fence posts
  const postCount = Math.floor(length / 3);

  // Vertical posts
  for (let i = 0; i <= postCount; i++) {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.25, 1.5, 0.25),
      woodMaterial,
    );

    post.position.set(-length / 2 + (length / postCount) * i, 0.75, 0);

    fence.add(post);
  }

  // Horizontal rails
  for (let y = 0.5; y <= 1; y += 0.5) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(length, 0.2, 0.2),
      woodMaterial,
    );

    rail.position.set(0, y, 0);
    fence.add(rail);
  }

  fence.position.set(x, -1.7, z);
  fence.rotation.y = rotation;

  scene.add(fence);

  return fence;
}
// Fence around the house
createFence(25, 30, 15, 0);
createFence(25, 40, 15, 0);

// Fence beside the road
createFence(40, 15, 20, Math.PI / 2);




//
// レール寸法の定義
//
const RAIL_CENTER_RADIUS = 10;   // レール中心半径
const RAIL_WIDTH = 1.5;          // レール幅（線路間隔）
const INNER_RADIUS = RAIL_CENTER_RADIUS - RAIL_WIDTH / 2;
const OUTER_RADIUS = RAIL_CENTER_RADIUS + RAIL_WIDTH / 2;

//
// レールマテリアル
//
const RailMaterial = new THREE.MeshStandardMaterial({
    color: 0x777777,
    roughness: 0.4,
    metalness: 0.2,
});


// RailGroup
const RailGroup = new THREE.Group();

// 内側レール
const innerRail = new THREE.Mesh(
    new THREE.TorusGeometry(INNER_RADIUS, 0.03, 12, 128),
    RailMaterial
);

innerRail.rotation.x = Math.PI / 2;
innerRail.position.y = -1.55;

// 外側レール
const outerRail = new THREE.Mesh(
    new THREE.TorusGeometry(OUTER_RADIUS, 0.03, 12, 128),
    RailMaterial
);

outerRail.rotation.x = Math.PI / 2;
outerRail.position.y = -1.55;

// 枕木の形状
const sleeperGeometry = new THREE.BoxGeometry(
    0.18,  // 幅
    0.20,  // 高さ
    2.0   // 長さ
);

// 枕木の材質
const sleeperMaterial = new THREE.MeshStandardMaterial({
    color: 0x634123
});

// 枕木の原型
const sleeperTemplate = new THREE.Mesh(
    sleeperGeometry,
    sleeperMaterial
);

// 枕木をまとめるGroup
const sleepersGroup = new THREE.Group();

// 30本の枕木を配置
for (let i = 0; i < 30; i++) {

    // 回転の中心となるGroup
    const pivot = new THREE.Group();

    // 枕木を複製
    const sleeper = sleeperTemplate.clone();

    // 円の中心から9.5離れた位置に置く
    sleeper.position.set(0, -1.6, RAIL_CENTER_RADIUS);

    pivot.add(sleeper);

    // 12度ずつ回転
    pivot.rotation.y = i * Math.PI * 2 / 30;

    sleepersGroup.add(pivot);
}

//scene.add(sleepersGroup);

class wheel extends THREE.Object3D { // Three.jsのObject3Dクラスを継承​
    constructor(radius, width, segments, color, x, y, z){
        super();

        this.geometry = new THREE.CylinderGeometry(
            radius,
            radius,
            width,
            segments
        );

        this.material = new THREE.MeshPhongMaterial({
            color: color
        });

        this.mesh = new THREE.Mesh(
            this.geometry,
            this.material
        );

        this.position.set(x, y, z);

        this.mesh.rotation.y = Math.PI / 2;
        this.mesh.rotation.z = Math.PI / 2;

        this.add(this.mesh);
    }

    rotateWheel(speed) {
        this.rotation.z += speed;
    }
  }


class toytrain extends THREE.Group {

    constructor(){

        super();

        this.wheels = [];

        // ボディ
        const cubeGeometry =
            new THREE.BoxGeometry(1.2,2,1.8);

        const cubeMaterial =
            new THREE.MeshPhongMaterial({
                color: 0x0000ff
            });

        const cube =
            new THREE.Mesh(
                cubeGeometry,
                cubeMaterial
            );

        cube.position.set(3.5,0.3,0);

        this.add(cube);

        // 円筒
        const cylinderGeometry =
            new THREE.CylinderGeometry(
                0.8,0.8,2,20
            );

        const cylinderMaterial =
            new THREE.MeshBasicMaterial({
                color: 0x00ff00
            });

        const cylinder =
            new THREE.Mesh(
                cylinderGeometry,
                cylinderMaterial
            );

        cylinder.rotation.z =
            Math.PI/2;

        cylinder.position.x = 2;

        this.add(cylinder);

        // 三角
        const coneGeometry =
            new THREE.ConeGeometry(
                0.3,
                0.5,
                20
            );

        const coneMaterial =
            new THREE.MeshBasicMaterial({
                color: 0x8b4513,
            });

        const cone =
            new THREE.Mesh(
                coneGeometry,
                coneMaterial
            );

        cone.rotation.x =
            Math.PI;

        cone.position.set(
            1.5,
            0.9,
            0
        );

        this.add(cone);

        // 小さい車輪
        const wheel1 =
            new wheel(
                0.3,0.1,20,
                0xffff00, 
                1.5,-0.8,0.6
            );
        const wheel1material =
            new THREE.MeshStandardMaterial({
                color: 0xffff00,
                flatShading: true
            });
        wheel1.mesh.material = wheel1material;

        const woodTexture =
            new THREE.TextureLoader().load(
                "mokume.png"
            );

        const wheel2 =
            new wheel(
                0.3,0.1,20,
                0xffff00,
                2.2,-0.8,0.6
            );

        const wheel2material =
            new THREE.MeshStandardMaterial({
                map: woodTexture
            });
        wheel2.mesh.material = wheel2material;    

        const wheel3 =
            new wheel(
                0.3,0.1,20,
                0xffff00,
                1.5,-0.8,-0.6
            );

        const wheel3material =
            new THREE.MeshStandardMaterial({
                color: 0xffff00,
                wireframe: true
            });
        wheel3.mesh.material = wheel3material;

        const wheel4 =
            new wheel(
                0.3,0.1,20,
                0xffff00,
                2.2,-0.8,-0.6
            );

        const wheel4material =
            new THREE.MeshStandardMaterial({
                map: woodTexture
            });
        wheel4.mesh.material = wheel4material;

        // 大車輪
        const wheelBig1 =
            new wheel(
                0.5,0.1,20,
                0xff0000,
                3.5,-0.8,1
            );

        const wheelBig1material =
            new THREE.MeshStandardMaterial({
                color: 0xff0000,
                wireframe: true
            });
        wheelBig1.mesh.material = wheelBig1material;

        const wheelBig2 =
            new wheel(
                0.5,0.1,20,
                0xff0000,
                3.5,-0.8,-1
            );

        this.wheels.push(
            wheel1,
            wheel2,
            wheel3,
            wheel4,
            wheelBig1,
            wheelBig2
        );

        this.add(wheel1);
        this.add(wheel2);
        this.add(wheel3);
        this.add(wheel4);
        this.add(wheelBig1);
        this.add(wheelBig2);
    }

    update(){

        this.wheels.forEach(w=>{
            this.rotation.y = Math.PI / 2;
            w.rotateWheel(0.05);
        });
    }
}

const train = new toytrain();
const orbitGroup = new THREE.Group();
//Toytrainを公転グループに入れる
orbitGroup.add(train);
//円の中心から10だけ離す
train.position.set(10, -0.5, 0);
train.rotation.y = Math.PI / 2;
//シーンに追加
scene.add(orbitGroup);



//
// Groupへ追加
//
RailGroup.add(innerRail);
RailGroup.add(outerRail);
RailGroup.add(sleepersGroup);

scene.add(RailGroup);

// アニメーション 
function animate() {
 requestAnimationFrame(animate);
 // グループ全体をY軸の周りに回転
 train.update();
// 列車をレール上で公転
 orbitGroup.rotation.y += 0.01;
 controls.update();
 train.update(); 
 train.rotation.y = -Math.PI / 2;
 renderer.render(scene, camera);
} 
animate();
import db from "./firebaseService.js";
import { Filter } from "firebase-admin/firestore";

//GetAll
async function GettAllCapitals(collection, document, operator, type) {

    const citiesRef = db.collection(collection);
    const snapshot = await citiesRef.where(document, operator, type).get();

    if (snapshot.empty) {
        console.log("It's empty");
        return;
    }

    snapshot.forEach(doc => {
        console.log(doc.id, "=>", doc.data());
    })
}
//await GettAllCapitals("order", "status", "==", true);

//AND
async function AndQuery(collection, document, operator, type, document2, operator2, type2) {
    const citiesRef = db.collection(collection);
    const snapshot = await citiesRef
                        .where(document, operator, type)
                        .where(document2, operator2, type2)
                        .get();

    if (snapshot.empty) {
        console.log("It's empty");
        return;
    }

    snapshot.forEach(doc => {
        console.log(doc.id, "=>", doc.data());
    })                    


}
//await AndQuery("staff", "active", "==", true, "position", "==", "Bartender");

//Or
async function OrQuery(collection, document, operator, type, document2, operator2, type2) {
    const citiesRef = db.collection(collection);
    const snapshot = await citiesRef.where(
                        Filter.or(
                            Filter.where(document, operator, type),
                            Filter.where(document2, operator2, type2)
                        )).get();

    if (snapshot.empty) {
        console.log("It's empty");
        return;
    }

    snapshot.forEach(doc => {
        console.log(doc.id, "=>", doc.data());
    })                    


}

//await OrQuery("staff", "position", "==", "Mesero", "position", "==", "Bartender");

//Order By and Limit
async function OrderByAndLimit(collection, document) {
    const citiesRef = db.collection(collection);
    const snapshot = await citiesRef.orderBy(document).limit(4).get();
                       

    if (snapshot.empty) {
        console.log("It's empty");
        return;
    }

    snapshot.forEach(doc => {
        console.log(doc.id, "=>", doc.data());
    })                    


}

await OrderByAndLimit("order", "date");

/*
TALLER
1) Conectar lo que tenemos a nuestra base
2) Llenar con datos
3) Volver las funciones genericas
4) Subir a Git

*/ 


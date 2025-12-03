from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
app=FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_methods=["*"],
    allow_origins=["*"],
    allow_headers=["*"]

)
db=[]

class form_data(BaseModel):
    name:str
    age:int
    id:int
    dob:str

    

@app.post("/submit")   
def submit_form (data:form_data):
    db.append(data.dict())
    return {"message": "Added Successfully"}

@app.get("/records")
def get():
    return db

@app.delete("/delete/{id}")
def delete(id:int):
    for i in db:
        if i["id"]==id:
            db.remove(i)
            return {"message":"Deleted Successfully"}
    return {"message":"Record not found"}

@app.put("/update/{id}")
def update(id:int,data:form_data):
    for i in db:
        if i["id"]==id:
            i["name"]=data.name
            i["age"]=data.age
            i["dob"]=data.dob
            return{"message":"Updated Successfully"}
    return{"message":"Record not found"}

if __name__ == "__main__":
 
    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)


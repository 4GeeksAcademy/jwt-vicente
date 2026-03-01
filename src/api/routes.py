"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from sqlalchemy import select
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity


api = Blueprint('api', __name__)

CORS(api)


@api.route('/signup', methods=['POST'])
def handle_signup():
    body = request.json

    if not body or not body.get("email") or not body.get("password"):
        return jsonify({"msg": "Missing email or password"}), 400

    email_exist = db.session.execute(
        select(User).where(User.email == body.get("email"))
    ).scalar_one_or_none()

    if email_exist:
        return jsonify({"msg": "Email already exists"}), 400


    new_user = User(
        email=body.get("email"),
        password=body.get("password"),
        is_active=True
    )
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"msg": "User created successfully"}), 201

@api.route('/login', methods=['POST'])
def token_login():
    body = request.get_json()
    email = body.get("email")
    password = body.get("password")

    user = db.session.execute(
        select(User).where(User.email == email, User.password == password)
    ).scalar_one_or_none()

    if user is None:
        return jsonify({"msg": "email or password incorrect"}), 401

    access_token = create_access_token(identity=str(user.id))

    return jsonify({
        "token": access_token,
        "user_id": user.id
    }), 200

@api.route('/private', methods=["GET"])
@jwt_required()
def private():
    current_user_id = get_jwt_identity()
    user = db.session.execute(select(User).where(
        User.id == current_user_id)).scalar_one_or_none()
    
    if user:
        return jsonify({"id": user.id, "email": user.email}), 200
    
    return jsonify({"msg": "user not found"}), 404

@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():

    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }

    return jsonify(response_body), 200

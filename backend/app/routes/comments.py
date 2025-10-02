from flask import Blueprint, jsonify, request
from ..models import Comment, db

# Create the blueprint
bp = Blueprint("comments", __name__, url_prefix="/api/comments")

# ===== GET all comments =====
@bp.route("/", methods=["GET"])
def get_comments():
    comments = Comment.query.all()
    return jsonify([{"id": c.id, "text": c.text} for c in comments])

# ===== POST (create) comment =====
@bp.route("/", methods=["POST"])
def create_comment():
    data = request.json
    new_comment = Comment(text=data['text'])
    db.session.add(new_comment)
    db.session.commit()
    return jsonify({"id": new_comment.id, "text": new_comment.text})

# ===== PUT (update) comment =====
@bp.route("/<int:id>", methods=["PUT"])
def update_comment(id):
    data = request.json
    comment = Comment.query.get_or_404(id)
    comment.text = data['text']
    db.session.commit()
    return jsonify({"id": comment.id, "text": comment.text})

# ===== DELETE comment =====
@bp.route("/<int:id>", methods=["DELETE"])
def delete_comment(id):
    comment = Comment.query.get_or_404(id)
    db.session.delete(comment)
    db.session.commit()
    return jsonify({"message": "Deleted"})
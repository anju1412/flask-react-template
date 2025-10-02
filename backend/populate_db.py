from app import create_app, db
from app.models import Comment

app = create_app()

with app.app_context():
    # Create all tables if they don't exist
    db.create_all()

    # Check if comment table is empty
    if Comment.query.count() == 0:
        # Sample comments
        sample_comments = [
            Comment(text="Hello from Flask!"),
            Comment(text="This is a second comment"),
            Comment(text="React + Flask is awesome"),
            Comment(text="Testing comments feature"),
            Comment(text="This is the fifth sample comment")
        ]

        db.session.add_all(sample_comments)
        db.session.commit()
        print("Added 5 sample comments to the database.")
    else:
        print("Comment table already has data, skipping.")

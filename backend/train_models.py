import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.applications import ResNet50, MobileNetV2, EfficientNetB3
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D
from tensorflow.keras.models import Model

DATASET_PATH = "dataset"
IMG_SIZE = (224,224)
BATCH_SIZE = 32
EPOCHS = 5   # testing phase

# ---------------- DATA ----------------
datagen = ImageDataGenerator(
    rescale=1./255,
    validation_split=0.2
)

train_data = datagen.flow_from_directory(
    DATASET_PATH,
    target_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    class_mode="categorical",
    subset="training"
)

val_data = datagen.flow_from_directory(
    DATASET_PATH,
    target_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    class_mode="categorical",
    subset="validation"
)

NUM_CLASSES = train_data.num_classes


# ---------------- MODEL BUILDER ----------------
def build_model(base_model):

    base_model.trainable = False

    x = base_model.output
    x = GlobalAveragePooling2D()(x)
    x = Dense(256, activation="relu")(x)
    outputs = Dense(NUM_CLASSES, activation="softmax")(x)

    model = Model(inputs=base_model.input, outputs=outputs)

    model.compile(
        optimizer="adam",
        loss="categorical_crossentropy",
        metrics=["accuracy"]
    )
    return model


models = {
    "ResNet50": ResNet50(weights="imagenet",
                         include_top=False,
                         input_shape=(224,224,3)),

    "MobileNetV2": MobileNetV2(weights="imagenet",
                               include_top=False,
                               input_shape=(224,224,3)),

    "EfficientNetB3": EfficientNetB3(weights="imagenet",
                                     include_top=False,
                                     input_shape=(224,224,3))
}

results = {}

# ---------------- TRAIN ----------------
for name, base in models.items():

    print(f"\nTraining {name}")

    model = build_model(base)

    history = model.fit(
        train_data,
        validation_data=val_data,
        epochs=EPOCHS
    )

    best_acc = max(history.history["val_accuracy"])
    results[name] = best_acc

    model.save(f"{name}.h5")


print("\nFINAL ACCURACY")
for k,v in results.items():
    print(f"{k}: {v*100:.2f}%")
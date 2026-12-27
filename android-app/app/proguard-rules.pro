# Keep Compose and DataStore runtime metadata cleanly
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod
-keepclassmembers class * {
    @androidx.annotation.Keep <methods>;
}

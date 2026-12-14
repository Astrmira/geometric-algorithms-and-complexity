module

public import EpsNetsAnalysis.TwoB.Radial
public import EpsNetsAnalysis.TwoB.Dual
public import EpsNetsAnalysis.TwoB.Sharp
public import EpsNetsAnalysis.TwoB.ZeroWidth
public import EpsNetsAnalysis.BinaryAspect
public import EpsNetsAnalysis.Transversals.Dual.Maximum

open EpsNets3D EpsNets3D.TwoB

#print invAck
#print Exposed
#print DualNetStrict
#print StrongNet
#check recursive_cubics
#check Dense.sample
#check cubic_hypographs_embed_in_almost_circular_ellipses
#check cubic_envelope
#check ellipse_union
#check sharp_bucket
#check interval_dichotomy
#check dual_log_lower
#check BinaryGrid.aspect_lower

#print axioms recursive_cubics
#print axioms Dense.sample
#print axioms cubic_hypographs_embed_in_almost_circular_ellipses
#print axioms cubic_switches
#print axioms cubic_envelope
#print axioms ellipse_switches
#print axioms ellipse_union
#print axioms sharp_bucket
#print axioms interval_dichotomy
#print axioms dual_log_lower
#print axioms BinaryGrid.aspect_lower

open EpsNets3D.Transversals

#print Dual.Interval
#print Dual.cost
#print Dual.factor
#check Dual.plane
#check Dual.sharp_dual
#check Dual.dual_order
#print axioms Thin.Simple.net
#print axioms Dual.plane
#print axioms Dual.sharp_dual
#print axioms Dual.dual_order

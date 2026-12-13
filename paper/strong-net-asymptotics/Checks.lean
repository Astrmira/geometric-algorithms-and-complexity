module

public import EpsNetsAnalysis.Transversals.Shallow.Halfspace
public import EpsNetsAnalysis.Transversals.Profile.Limit
public import EpsNetsAnalysis.Transversals.Profile.Space
public import EpsNetsAnalysis.Transversals.Omit.Fixed
public import EpsNetsAnalysis.Transversals.Omit.Corner

open EpsNets3D.Transversals

#print Shallow.Lifted
#print Profile.b
#print Profile.error
#print Omit.Fixed
#print Omit.Carries

#check Shallow.shallow_half
#check Shallow.halfspaces
#check Shallow.ellipses
#check Profile.plane_lift
#check Profile.ball_lift
#check Profile.open_unit_lift
#check Profile.upper_profile
#check Profile.uniform
#check Omit.uniform
#check Omit.fixed_thresholds
#check Omit.Carries.bound
#check Omit.Carries.three
#check Omit.thousand_three
#check Omit.four

#print axioms Shallow.shallow_half
#print axioms Shallow.halfspaces
#print axioms Shallow.ellipses
#print axioms Profile.plane_lift
#print axioms Profile.ball_lift
#print axioms Profile.open_unit_lift
#print axioms Profile.upper_profile
#print axioms Profile.uniform
#print axioms Omit.uniform
#print axioms Omit.fixed_thresholds
#print axioms Omit.Carries.bound
#print axioms Omit.Carries.three
#print axioms Omit.thousand_three
#print axioms Omit.four

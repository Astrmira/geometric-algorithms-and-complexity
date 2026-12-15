module

public import EpsNetsAnalysis.Transversals.Remaining.RecordDepth
public import EpsNetsAnalysis.Transversals.Remaining.RecordGate

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

def hull (m : ℕ) (x : ℝ) := 2 + facet m 0 x / 2
def charge (m : ℕ) (x : ℝ) :=
  ((4-(m:ℝ))*hull m x + m*hull (m-1) x)/4

def hullCode (m n i : ℕ) := cn 2 + facetCode m 0 n i * frac 1 2
def chargeCode (m n i : ℕ) :=
  ((cn 4-cn m)*hullCode m n i + cn m*hullCode (m-1) n i)*frac 1 4

theorem charge_val (m n i : ℕ) (h : i < n) (x : ℝ) :
    (chargeCode m n i).val x = charge m (((i:ℝ)+x)/n) := by
  simp only [chargeCode,hullCode,hull,charge,val_add,val_mul,val_sub,val_const,val_frac,
    Nat.cast_one,Nat.cast_ofNat,facet_val _ _ _ _ h]
  ring

def areaCap (z : ℝ) := 2*z^3-z^4
def ramp (n j : ℕ) (z : ℝ) :=
  n*(areaCap ((j+1:ℕ)/(n:ℝ))-areaCap ((j:ℝ)/n)) - gate (j+1) (n*z)
def areaCapCode (n j : ℕ) := cn 2 * (frac j n)^3 - (frac j n)^4
def rampCode (n j i : ℕ) :=
  cn n*(areaCapCode n (j+1) - areaCapCode n j) - gateX (j+1) i

theorem ramp_val (n j i : ℕ) (h : i < n) (x : ℝ) (l : 0 ≤ x) (r : x ≤ 1) :
    (rampCode n j i).val x = ramp n j (((i:ℝ)+x)/n) := by
  simp only [rampCode,ramp,areaCapCode,areaCap,val_const,val_pow,val_frac,val_mul,val_sub,
    gateX_val _ _ _ h _ l r,Nat.cast_ofNat]

end
end EpsNets3D.Transversals.Records

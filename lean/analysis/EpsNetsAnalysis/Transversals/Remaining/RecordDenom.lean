module

public import EpsNetsAnalysis.Transversals.Remaining.RecordInv
public import EpsNetsAnalysis.Transversals.Remaining.RecordMoment

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

def gateQ (n j u v : ℕ) := frac (min v (j*v-n*u)) v

theorem gateQ_val (n j u v : ℕ) (h : 0 < v) (x : ℝ) :
    (gateQ n j u v).val x = gate j (n*((u:ℝ)/v)) := by
  have p : 0 < (v:ℝ) := by exact_mod_cast h
  rw [gateQ,val_frac,gate]
  by_cases e : j*v ≤ n*u
  · have a : (j:ℝ)*v ≤ n*u := by exact_mod_cast e
    have b : (j:ℝ) ≤ n*(u/(v:ℝ)) := by rw [← mul_div_assoc,le_div_iff₀ p];exact a
    simp [Nat.sub_eq_zero_of_le e,max_eq_left (sub_nonpos.mpr b)]
  have t : n*u ≤ j*v := by omega
  have f : 0 ≤ (j:ℝ)-n*(u/(v:ℝ)) := by
    rw [sub_nonneg,← mul_div_assoc,div_le_iff₀ p]
    exact_mod_cast t
  rw [max_eq_right f,Nat.cast_min,Nat.cast_sub t,Nat.cast_mul,Nat.cast_mul]
  rw [← min_div_div_right p.le,div_self p.ne']
  congr 1
  field_simp

def denominator (n j : ℕ) (q : ℝ) :=
  let a := 1-gate j (n*q)
  let b := gate (j+1) (n*q)
  q*area a b - moment n j a b

def denominatorCode (n j u v : ℕ) :=
  let a := cn 1-gateQ n j u v
  let b := gateQ n (j+1) u v
  frac u v*areaCode a b - momentCode n j a b

theorem denominator_val (n j u v : ℕ) (h : 0 < v) (x : ℝ) :
    (denominatorCode n j u v).val x = denominator n j (u/(v:ℝ)) := by
  simp [denominatorCode,denominator,gateQ_val _ _ _ _ h]

end
end EpsNets3D.Transversals.Records

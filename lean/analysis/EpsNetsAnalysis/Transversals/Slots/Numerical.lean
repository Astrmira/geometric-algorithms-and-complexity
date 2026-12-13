module

public import EpsNetsAnalysis.Transversals.Slots.Sample

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

variable {D M : ℕ} {A : Finset ℕ} {q : ℕ → ℕ}


def qCoeff (A : Finset ℕ) (j : ℕ) := ∏ i ∈ A.erase j,(i:ℚ)/((i:ℚ)-j)
def qTotal (A : Finset ℕ) := ∑ i ∈ A,|qCoeff A i|
def qFraction (D : ℕ) (A : Finset ℕ) :=
  1+((qTotal A)^2-1)/(1+∑ i ∈ A,qTotal A * |qCoeff A i|/((D:ℚ)*i-1))

theorem cast_total (A : Finset ℕ) : ((qTotal A:ℚ):ℝ) = totalL A id := by
  simp [qTotal,qCoeff,totalL,coeff]

theorem cast_fraction (D : ℕ) (A : Finset ℕ) :
    ((qFraction D A:ℚ):ℝ) = fraction D A id := by
  simp [qFraction,cast_total,fraction,fee,coeff,qCoeff]

def triNodes : Finset ℕ := {1,15,48}
def sixNodes : Finset ℕ := {1,25,91,170,236,260}

theorem three_expected :
    (7:ℝ)/3*fraction 3 triNodes id=419895/141059 := by
  rw [←cast_fraction]
  simpa only [Rat.cast_mul,Rat.cast_div,Rat.cast_ofNat] using congrArg (fun i : ℚ => (i:ℝ)) (by decide +kernel :
    (7:ℚ)/3*qFraction 3 triNodes=419895/141059)

set_option maxRecDepth 4000 in
set_option maxHeartbeats 1000000 in
theorem six_expected :
    (7:ℝ)/3*fraction 3 sixNodes id<2956/1000 := by
  rw [←cast_fraction]
  simpa only [Rat.cast_mul,Rat.cast_div,Rat.cast_ofNat] using (Rat.cast_lt (K:=ℝ)).mpr (by decide +kernel :
    (7:ℚ)/3*qFraction 3 sixNodes<2956/1000)

end
end EpsNets3D.Transversals.Rank

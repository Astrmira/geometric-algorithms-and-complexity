module

public import EpsNetsAnalysis.Transversals.Navigation.Euclid
public import Mathlib.Analysis.Convex.Radon

@[expose] public section

namespace EpsNets3D.Transversals.Pairs
noncomputable section
open scoped Classical
open Finset Nav

abbrev E := Space 3

variable {P A F : Finset E} {a b x y z c d u v : E} {r t : ℝ}

/-- 在完整样本上按真实欧氏距离截取的开球迹。 -/
def Exact (P A : Finset E) : Prop :=
  A ⊆ P ∧ ∃ c : E, ∃ r : ℝ, 0 < r ∧ ∀ z ∈ P, dist c z < r ↔ z ∈ A

def gap (a b c : E) := dist c b ^ 2 - dist c a ^ 2

def along (u v : E) (t : ℝ) := (1-t) • u + t • v

theorem pos_iff : 0 < gap a b c ↔ dist c a < dist c b := by
  unfold gap
  constructor <;> intro h <;> nlinarith [dist_nonneg (x:=c) (y:=a),dist_nonneg (x:=c) (y:=b)]

theorem gap_eq : gap a b c = ‖b‖^2 - ‖a‖^2 - 2 * inner ℝ c (b-a) := by
  rw [gap,dist_eq_norm,dist_eq_norm,norm_sub_sq_real,norm_sub_sq_real,inner_sub_right]
  ring

theorem gap_along (a b u v : E) (t : ℝ) :
    gap a b (along u v t) = (1-t) * gap a b u + t * gap a b v := by
  simp only [gap_eq,along,inner_add_left,real_inner_smul_left]
  ring

theorem flip (a b u : E) : gap b a u = -gap a b u := by
  simp [gap]

theorem trans (a b c u : E) : gap a c u = gap a b u + gap b c u := by
  simp only [gap]
  ring

theorem Exact.separate (h : Exact P A) :
    ∃ c, ∀ x ∈ A, ∀ y ∈ P, y ∉ A → 0 < gap x y c := by
  obtain ⟨s,c,r,_,g⟩ := h
  refine ⟨c,fun x i y k q => pos_iff.mpr ?_⟩
  exact ((g x (s i)).mpr i).trans_le (le_of_not_gt (mt (g y k).mp q))

theorem of_separate (s : A ⊆ P) (h : A.Nonempty)
    (g : ∀ x ∈ A, ∀ y ∈ P, y ∉ A → 0 < gap x y c) : Exact P A := by
  obtain ⟨x,i,maxi⟩ := exists_max_image A (dist c) h
  obtain ⟨r,hr,hr'⟩ : ∃ r : ℝ, dist c x < r ∧ ∀ y ∈ P, y ∉ A → r ≤ dist c y := by
    by_cases w : (P \ A).Nonempty
    · obtain ⟨y,j,mins⟩ := exists_min_image (P \ A) (dist c) w
      obtain ⟨k,l⟩ := mem_sdiff.mp j
      exact ⟨dist c y,pos_iff.mp (g x i y k l), fun z m n => mins z (mem_sdiff.mpr ⟨m,n⟩)⟩
    exact ⟨dist c x+1,by linarith,fun z j n => False.elim (w ⟨z,mem_sdiff.mpr ⟨j,n⟩⟩)⟩
  refine ⟨s,c,r,dist_nonneg.trans_lt hr,fun y j => ⟨fun w => ?_,fun k => (maxi y k).trans_lt hr⟩⟩
  by_contra h'
  exact (hr' y j h').not_gt w

end
end EpsNets3D.Transversals.Pairs

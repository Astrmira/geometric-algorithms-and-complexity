module

public import EpsNetsAnalysis.Transversals.Pairs.Common
public import EpsNetsAnalysis.Transversals.Remaining.ElevenTheorem
public import Mathlib.Tactic.FinCases

@[expose] public section

namespace EpsNets3D.Transversals.Pairs
noncomputable section
open scoped Classical
open Finset Eleven

variable {P A T : Finset E} {a x : E}

def coords (x : E) : Point := (x 0,x 1,x 2)

theorem coords_inj : Function.Injective coords := by
  intro x y e
  simp only [coords,Prod.mk.injEq] at e
  ext i
  fin_cases i
  · exact e.1
  · exact e.2.1
  exact e.2.2

theorem metric_bridge (c x : E) :
    Eleven.sq (coords x-coords c) = dist c x ^ 2 := by
  simp [coords,Eleven.sq,EuclideanSpace.dist_sq_eq,Real.dist_eq,Fin.sum_univ_three]
  ring

theorem free_bridge {Q : Finset Point} (f : free (A.image coords) Q)
    (s : A ⊆ P) (u : T.image coords ⊆ Q) (m : T.card = 3) (h : Exact P T) : False := by
  obtain ⟨r,c,b,hb,w⟩ := h
  let B : ContinuousBall3 ℝ := ⟨c 0,c 1,c 2,b^2,by positivity⟩
  have a (x : E) (i : x ∈ P) : 0 < score B (coords x) ↔ x ∈ T := by
    change 0 < b^2-Eleven.sq (coords x-coords c) ↔ x ∈ T
    rw [metric_bridge,← w x i]
    constructor <;> intro y <;> nlinarith [dist_nonneg (x:=c) (y:=x)]
  have v : (T.image coords).card=3 := by rw [card_image_of_injective _ coords_inj,m]
  obtain ⟨g,l,d,p⟩ := Eleven.strict (P:=A.image coords) _ (linear B)
    (card_pos.mp (show 0 < (T.image coords).card from by omega))
    (by rintro _ j; obtain ⟨x,i,rfl⟩ := mem_image.mp j;exact (a x (r i)).mpr i)
    (by
      intro z j k
      obtain ⟨x,i,rfl⟩ := mem_image.mp j
      exact le_of_not_gt (fun e => k (mem_image_of_mem _ ((a x (s i)).mp e))))
  exact f _ u v _ l d p

def nonneighbors (P : Finset E) (x : E) :=
  (P.erase x).filter fun y => Missing P x y

/-- 由十一点定理排除十一个非邻点，不对十六点样本作一般位置限制。 -/
theorem degree (n : P.card = 16) (h : Resists P 11) (i : x ∈ P) :
    (nonneighbors P x).card ≤ 10 := by
  by_contra! many
  obtain ⟨A,s,m⟩ := exists_subset_card_eq (show 11 ≤ (nonneighbors P x).card from many)
  have p : A ⊆ P := s.trans ((filter_subset ..).trans (erase_subset ..))
  have b : x ∉ A := fun e => (mem_erase.mp (mem_filter.mp (s e)).1).1 rfl
  obtain ⟨Q,j,v,f⟩ := Eleven.lifted_obstruction (A.image coords)
    (by rw [card_image_of_injective _ coords_inj,m])
  let F := A.filter fun a => coords a ∈ Q
  have z : F.image coords = Q := by
    ext a
    constructor
    · intro w
      obtain ⟨y,l,rfl⟩ := mem_image.mp w
      exact (mem_filter.mp l).2
    intro w
    obtain ⟨y,l,rfl⟩ := mem_image.mp (j w)
    exact mem_image_of_mem _ (mem_filter.mpr ⟨l,w⟩)
  have e : x ∉ F := fun w => b (mem_filter.mp w).1
  have l : F.card = 4 := by rw [← v,← z,card_image_of_injective _ coords_inj]
  have fs : F ⊆ A := filter_subset ..
  obtain ⟨T,t,r,d⟩ := five n h _ (insert_subset i (fs.trans p))
    (by rw [card_insert_of_notMem e,l])
  by_cases y : x ∈ T
  · obtain ⟨a,k,w,u⟩ := neighbour y r d
    have g := fs ((mem_insert.mp (t k)).resolve_left w)
    exact (mem_filter.mp (s g)).2 u
  refine free_bridge f p ?_ r d
  rw [← z]
  apply image_mono
  intro a g
  exact (mem_insert.mp (t g)).resolve_left (by rintro rfl;exact y g)

end
end EpsNets3D.Transversals.Pairs

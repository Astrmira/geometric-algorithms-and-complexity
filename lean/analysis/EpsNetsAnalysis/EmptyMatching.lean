module

public import EpsNetsAnalysis.ThresholdExamples
public import EpsNetsAnalysis.EmptyBalls

@[expose] public section

namespace EpsNets3D.Supplement
noncomputable section
open scoped Classical
open Finset


def ballData (j : ℕ) : ScaledBall3 := (boundaryBalls[j]?).getD (1,0,0,0,1)
def onSphere (j i : ℕ) := scaledBallOnBoundaryPt (ballData j) (getPt3D n19r4_pts i)

def checks19 (j : ℕ) :=
  decide (0 < (ballData j).1 ∧ 0 < (ballData j).2.2.2.2) &&
  (List.range 19).all (fun i => !(scaledBallContainsPt (ballData j) (getPt3D n19r4_pts i))) &&
  (countIn (onSphere j) (List.range 19) == 4) &&
  (countIn (fun i => onSphere i j) (List.range 19) == 4)

set_option maxHeartbeats 3000000 in
theorem valid19 : n19r4_pts.length = 19 ∧
    ((List.range n19r4_pts.length).map (getPt3D n19r4_pts)).Nodup ∧
    (List.range 19).all checks19 = true := by
  exact ⟨rfl,by decide,by decide⟩

theorem row19 {j : ℕ} (hj : j ∈ range 19) :
    ((0 < (ballData j).1 ∧ 0 < (ballData j).2.2.2.2) ∧
      ∀ i ∈ List.range 19, scaledBallContainsPt (ballData j) (getPt3D n19r4_pts i) = false) ∧
    countIn (onSphere j) (List.range 19) = 4 ∧
    countIn (fun i => onSphere i j) (List.range 19) = 4 := by
  have h := List.all_eq_true.mp valid19.2.2 j (List.mem_range.mpr (mem_range.mp hj))
  simp only [checks19,Bool.and_eq_true,decide_eq_true_eq,beq_iff_eq,List.all_eq_true,
    Bool.not_eq_true'] at h
  exact ⟨h.1.1,h.1.2,h.2⟩

def witness (j : ℕ) : Ball :=
  if h : j ∈ range 19 then
    scaledToContinuousBall (ballData j) (row19 h).1.1.1 (row19 h).1.1.2
  else ⟨0,0,0,1,by norm_num⟩

def P19 := input n19r4_pts
def boundary (B : Ball) := P19.filter fun x => ballPower B x = 0
def empty (B : Ball) := ∀ x ∈ P19, ¬ B.contains x

theorem P19_card : P19.card = 19 := by
  unfold P19 input
  rw [card_image_of_injOn (distinct valid19.2.1),card_range,valid19.1]

theorem boundary_iff {j : ℕ} (hj : j ∈ range 19) (i : ℕ) :
    ballPower (witness j) (point n19r4_pts i) = 0 ↔ onSphere j i = true := by
  unfold witness
  rw [dite_eq_left hj]
  simpa only [ContinuousBall3.onBoundaryInt,contBallEvalF,point,ballPower,sq,onSphere] using
    scaledToContinuousBall_onBoundary_iff (F := ℝ) (ballData j)
      (row19 hj).1.1.1 (row19 hj).1.1.2 (getPt3D n19r4_pts i)

theorem support19 {j : ℕ} (hj : j ∈ range 19) :
    empty (witness j) ∧ (boundary (witness j)).card = 4 := by
  constructor
  · intro x hx a
    obtain ⟨i,hi,rfl⟩ := mem_image.mp hx
    rw [witness,dite_eq_left hj] at a
    have h := (scaledToContinuousBall_iff (F := ℝ) (ballData j) (row19 hj).1.1.1
      (row19 hj).1.1.2 (getPt3D n19r4_pts i)).mp a
    rw [(row19 hj).1.2 i (List.mem_range.mpr (by rw [← valid19.1]; exact mem_range.mp hi))] at h
    contradiction
  unfold boundary P19 input
  rw [filter_image,card_image_of_injOn ((distinct valid19.2.1).mono (filter_subset _ _))]
  have h := (row19 hj).2.1
  rw [as_filter] at h
  refine Eq.trans ?_ h
  congr 1
  ext i
  simp only [mem_filter,valid19.1,boundary_iff hj]

theorem load19 (x : Space) (hx : x ∈ P19) :
    ((range 19).filter (fun j => ballPower (witness j) x = 0)).card = 4 := by
  obtain ⟨i,hi,rfl⟩ := mem_image.mp hx
  rw [valid19.1] at hi
  have h := (row19 hi).2.2
  rw [as_filter] at h
  refine Eq.trans ?_ h
  congr 1
  exact filter_congr (fun _ hj => boundary_iff hj i)

/-- 空球边界的分数命中问题，对所有连续实球施加约束。 -/
def feasible (w : Space → ℝ) :=
  (∀ x ∈ P19, 0 ≤ w x) ∧ ∀ B : Ball, empty B → 4 ≤ (boundary B).card →
    1 ≤ ∑ x ∈ boundary B, w x

theorem fractional_empty19 : P19.card = 19 ∧
    (∃ w, feasible w ∧ (∑ x ∈ P19, w x) = 19/4) ∧
    ∀ w, feasible w → 19/4 ≤ ∑ x ∈ P19, w x := by
  refine ⟨P19_card,⟨fun _ => 1/4,⟨fun _ _ => by norm_num,?_⟩,?_⟩,?_⟩
  · intro B _ h
    rw [sum_const,nsmul_eq_mul]
    linarith only [show (4:ℝ) ≤ (boundary B).card by exact_mod_cast h]
  · rw [sum_const,nsmul_eq_mul,P19_card]
    norm_num
  intro w hw
  have h := sum_le_sum (s := range 19) fun j hj =>
    hw.2 _ (support19 hj).1 (support19 hj).2.ge
  simp only [boundary,sum_filter,sum_const,card_range,nsmul_eq_mul] at h
  rw [sum_comm] at h
  have e (x) (hx : x ∈ P19) :
      (∑ j ∈ range 19, if ballPower (witness j) x = 0 then w x else 0) = 4*w x := by
    rw [← sum_filter,sum_const,nsmul_eq_mul,load19 x hx]
    norm_num
  rw [sum_congr rfl e,← mul_sum] at h
  norm_num at h
  linarith

end
end EpsNets3D.Supplement

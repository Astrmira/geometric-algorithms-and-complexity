module

public import EpsNetsAnalysis.Transversals.W.Sides

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {g : Scene I} {l : Labels g} {z : Stops l}

variable {k : ℕ} {S R T : I} {μ ν : Money I} {d : Bool} {p : Kind}

theorem relay_close (h : relay z k T d R) : Stops.Close l k T R :=
  close (p := some d) h.2.2

theorem relay_pass (h : relay z k T d R) (a : inner z (k+3) R d S p) :
    eligible z (k+3) T d S p := by
  have b := relay_close h
  refine ⟨a.1.comp h.2.1,far_stable a.2.1 b.1 b.2,?_⟩
  intro e pos dt ht
  subst d
  exact a.2.2 e pos rfl (h.2.1.1.has ht)

/-- 固定上层的一份权重，所有转移中介都经过两个点之一。 -/
theorem relay_card (z : Stops l) (k : ℕ) (T : I) (d : Bool) (S : I) :
    (univ.filter (fun R => relay z k T d R ∧ g.Over d S R)).card ≤ 64*width k := by
  let U := univ.filter (fun R => relay z k T d R ∧ g.Over d S R)
  let hit := fun x R => Has (g.ax (!d)) R x
  have lim (x : ℝ) : (U.filter (hit x)).card ≤ 32*width k := by
    let a := (g.ax d).lo T
    let u := if d then x else a
    let v := if d then a else x
    apply z.local_depth (x := u) (y := v) (t := T)
    · exact fun _ h => (mem_filter.mp (mem_filter.mp h).1).2.1.1
    · intro R hr
      obtain ⟨hr,hx⟩ := mem_filter.mp hr
      have hy := (mem_filter.mp hr).2.1.2.1.1.has (lo_mem _ _)
      cases d
      · exact ⟨hy,hx⟩
      · exact ⟨hx,hy⟩
    · exact fun _ h => relay_close (mem_filter.mp (mem_filter.mp h).1).2.1
  apply le_trans (cover2 U (hit ((g.ax (!d)).lo S)) (hit ((g.ax (!d)).hi S))
    (fun _ hr => (mem_filter.mp hr).2.2.ends))
  apply le_trans (Nat.add_le_add (lim _) (lim _))
  omega

theorem relay_load (n : Wallet z (k+3) ν) (T : I) (d : Bool) :
    (∑ R, gate (relay z k T d R) (center z (k+3) ν R d)) ≤
      (64*(width k:ℝ))*load z (k+3) ν T d := by
  have single (S : I) (p : Kind) :
      (∑ R, gate (relay z k T d R) (gate (inner z (k+3) R d S p) (ν S p))) ≤
        (64*(width k:ℝ)) * gate (eligible z (k+3) T d S p) (ν S p) := by
    let B := fun R => relay z k T d R ∧ g.Over d S R
    let h := gate (eligible z (k+3) T d S p) (ν S p)
    have hp : 0 ≤ h := gate_nonneg _ (n.pos S p)
    have mass (R : I) :
        gate (relay z k T d R) (gate (inner z (k+3) R d S p) (ν S p)) ≤ gate (B R) h := by
      rw [gate_and]
      apply gate_implies hp
      intro e
      exact ⟨⟨e.1,e.2.1⟩,(gate_on (relay_pass e.1 e.2) (ν S p)).ge⟩
    apply le_trans (sum_le_sum (s := univ) fun R _ => mass R)
    rw [sum_gate]
    apply mul_le_mul_of_nonneg_right _ hp
    exact_mod_cast relay_card z k T d S
  unfold center load
  simp_rw [gate_sum]
  rw [sum_comm,mul_sum]
  apply sum_le_sum
  intro S _
  rw [sum_comm,mul_sum]
  exact sum_le_sum fun p _ => single S p

/-- 每份转移权重的上界，允许父尺度权重为零。 -/
def Link (z : Stops l) (k : ℕ) (μ ν : Money I) :=
  ∀ R d, μ R (some d) * (192*(width (k+3):ℝ)) ≤ center z (k+3) ν R d

theorem transferred (n : Budget z (k+3) ν) (c : Link z k μ ν)
    (live : z.idx T ≤ k) :
    (∑ d, ∑ R, gate (relay z k T d R) (μ R (some d))) ≤ 64*(width k:ℝ) := by
  have step (d) :
      (∑ R, gate (relay z k T d R) (μ R (some d))) * (192*(width (k+3):ℝ)) ≤
        64*(width k:ℝ)*load z (k+3) ν T d := by
    apply le_trans _ (relay_load n.wallet T d)
    rw [sum_mul]
    refine sum_le_sum fun R _ => ?_
    rw [← gate_mul]
    exact gate_implies (center_pos n.wallet R d) fun h => ⟨h,c R d⟩
  have both := sum_le_sum (s := univ) fun d _ => step d
  rw [← sum_mul,← mul_sum] at both
  have pos : 0 < (width (k+3) : ℝ) := by exact_mod_cast wp (k+3)
  exact le_of_mul_le_mul_right (both.trans (mul_le_mul_of_nonneg_left
    (n.all T (by omega)) (by positivity))) (by positivity)

/-- 跨越总负载与交叉负载在缩小八倍的尺度同时封闭。 -/
theorem descend (m : Wallet z k μ) (n : Budget z (k+3) ν) (c : Link z k μ ν) :
    Budget z k μ := by
  have h (T) (t : z.idx T ≤ k) : (∑ d, crossing z k μ T d) ≤ 128*(width k:ℝ) :=
    (split_cross m T).trans (by linarith only [transferred n c t])
  exact ⟨m,fun T t => (split_load m T).trans (by linarith only [h T t]),h⟩

theorem empty_budget (z : Stops l) (k : ℕ) : Budget z k (fun _ _ => 0) := by
  refine ⟨⟨fun _ _ => le_rfl,fun _ => by simp [paid],?_,?_,?_⟩,?_,?_⟩
  · simp
  · simp
  · simp
  · intros; simp [load]
  · intros; simp [crossing]

end
end EpsNets3D.Transversals.W

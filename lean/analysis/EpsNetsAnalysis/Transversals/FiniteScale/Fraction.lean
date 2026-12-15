module

public import EpsNetsAnalysis.Transversals.FiniteScale.Samples

@[expose] public section

namespace EpsNets3D.Transversals.FiniteScale
noncomputable section
open scoped Classical
open Finset

open FiniteBallTables BridgeWitness

/-- 对连续空间里的所有开球施加分数覆盖约束。 -/
def Primal (P : Finset (ℝ × ℝ × ℝ)) (k : ℕ) (w : ℝ × ℝ × ℝ → ℝ) : Prop :=
  (∀ p ∈ P, 0 ≤ w p) ∧ ∀ B : ContinuousBall3 ℝ,
    k ≤ (P.filter B.contains).card → 1 ≤ ∑ p ∈ P.filter B.contains, w p

abbrev DualList := List (ℕ × ScaledBall3)

def degree (p : IntPt3) (L : DualList) : ℕ :=
  (L.map fun a => if inside a.2 p then a.1 else 0).sum

def dualOK (ps : List IntPt3) (k d : ℕ) (L : DualList) : Bool :=
  L.all (fun a => decide (valid ps a.2 k)) &&
    ps.all (fun p => decide (degree p L = d)) &&
    decide ((L.map Prod.fst).sum * k = d * ps.length)

def movedDual (n : ℕ) (bs : DualList) : DualList :=
  (List.range n).flatMap fun i => bs.map fun a => (a.1,liftBall i a.2)

def dualA := movedDual 3 weightsA

def dualB := movedDual 6 weightsB ++ (List.range 6).map (fun i => (8,bridge i 6))

set_option maxHeartbeats 0 in
theorem verifiedA : dualOK sampleA 7 7 dualA = true := by
  decide +kernel

set_option maxHeartbeats 0 in
theorem verifiedB : dualOK full 8 48 dualB = true := by
  decide +kernel

theorem weak_duality {ps : List IntPt3} {k : ℕ} (hn : ps.Nodup)
    {w : ℝ × ℝ × ℝ → ℝ} (hw : Primal (sites ps) k w)
    (bs : DualList) (hv : ∀ a ∈ bs, valid ps a.2 k) :
    (((bs.map Prod.fst).sum : ℕ) : ℝ) ≤
      ∑ p ∈ ps.toFinset, (degree p bs:ℝ) * w (embed p) := by
  induction bs with
  | nil => simp [degree]
  | cons a bs ih =>
    obtain ⟨hd,hr,hsize⟩ := hv a List.mem_cons_self
    let B := scaledToContinuousBall (F := ℝ) a.2 hd hr
    have tr : (sites ps).filter B.contains = sites (ps.filter (inside a.2)) :=
      continuous_trace ps a.2 hd hr
    have h := hw.2 B (by rw [tr,card_sites (hn.filter _),hsize])
    rw [tr,sites,sum_image embed_injective.injOn,List.toFinset_filter,sum_filter] at h
    have h' := mul_le_mul_of_nonneg_left h (Nat.cast_nonneg a.1)
    rw [mul_one,mul_sum] at h'
    have hrest := ih (fun c hc => hv c (List.mem_cons_of_mem _ hc))
    rw [List.map_cons,List.sum_cons,Nat.cast_add]
    refine (add_le_add h' hrest).trans_eq ?_
    rw [← sum_add_distrib]
    apply sum_congr rfl
    intro p _
    cases e : inside a.2 p <;> simp [degree,e,add_mul]

def FractionValue (P : Finset (ℝ × ℝ × ℝ)) (k : ℕ) (v : ℝ) : Prop :=
  (∃ w, Primal P k w ∧ ∑ p ∈ P, w p = v) ∧
  ∀ w, Primal P k w → v ≤ ∑ p ∈ P, w p

theorem fraction_value {ps : List IntPt3} {k d n : ℕ} {bs : DualList} (hn : ps.Nodup)
    (hlen : ps.length = n) (hk : 0 < k) (hd : 0 < d)
    (hv : dualOK ps k d bs = true) :
    FractionValue (sites ps) k ((n:ℝ)/k) := by
  have hp : (0:ℝ) < k := by exact_mod_cast hk
  have hq : (0:ℝ) < d := by exact_mod_cast hd
  constructor
  · refine ⟨fun _ => 1/k,⟨fun _ _ => by positivity,?_⟩,?_⟩
    · intro B hB
      rw [sum_const,nsmul_eq_mul,mul_one_div,le_div_iff₀ hp,one_mul]
      exact_mod_cast hB
    · rw [sum_const,nsmul_eq_mul,card_sites hn,hlen,mul_one_div]
  · intro w hw
    simp only [dualOK,Bool.and_eq_true,List.all_eq_true,decide_eq_true_eq] at hv
    have h := weak_duality hn hw bs hv.1.1
    have sumDeg : ∑ p ∈ ps.toFinset, (degree p bs:ℝ) * w (embed p) =
        (d:ℝ) * ∑ p ∈ sites ps, w p := by
      rw [sites,sum_image embed_injective.injOn,mul_sum]
      exact sum_congr rfl fun p m => by rw [hv.1.2 p (List.mem_toFinset.mp m)]
    rw [sumDeg] at h
    have e : (((bs.map Prod.fst).sum : ℕ):ℝ)*k=(d:ℝ)*n := by
      exact_mod_cast hv.2.trans (congrArg (d * ·) hlen)
    apply (mul_le_mul_iff_right₀ hq).mp
    rwa [← mul_div_assoc,← e,mul_div_cancel_right₀ _ hp.ne']

end
end EpsNets3D.Transversals.FiniteScale

module

public import EpsNetsAnalysis.Transversals.Remaining.Packed
public import EpsNetsAnalysis.Transversals.Remaining.Net87

@[expose] public section
namespace EpsNets3D.Transversals.Packed
open FiniteBallTables Finset
open scoped Classical

abbrev Point := ℝ × ℝ × ℝ
abbrev Data := ℕ × ℕ × ScaledBall3

def check (ps : List IntPt3) (x : ℕ) (r : Data) : Bool :=
  let (y,z,b) := r
  decide (x < 135 ∧ y < z ∧ z < 135 ∧ x ≠ y ∧ x ≠ z ∧ smallBall b) &&
  (signs ps b == (flag x ||| flag y ||| flag z))

noncomputable def vacant (ps : List IntPt3) (A : Finset Point) (i : ℕ) :=
  flags (sites ps \ A) (getPt3D ps i)

def Clean (ps : List IntPt3) : Prop :=
  ps.Nodup ∧ ps.length = 135 ∧ ∀ p ∈ ps, smallPoint p

def Hits (ps : List IntPt3) (S : Finset Point) :=
  StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (1/45) (sites ps) S

theorem get_eq {ps : List IntPt3} {i : ℕ} (h : i < ps.length) :
    getPt3D ps i = ps[i] := by simp [getPt3D,List.getElem?_eq_getElem h]

theorem blocked {ps : List IntPt3} {x y z : ℕ} {b : ScaledBall3} {A : Finset Point}
    (h : Clean ps) (w : check ps x (y,z,b) = true) (H : Hits ps A)
    (hx : vacant ps A x = true) (hy : vacant ps A y = true) (hz : vacant ps A z = true) :
    False := by
  simp only [check,Bool.and_eq_true,decide_eq_true_eq,beq_iff_eq] at w
  obtain ⟨⟨xlt,yz,zlt,xy,xz,hb⟩,hw⟩ := w
  obtain ⟨nd,len,sm⟩ := h
  let B := scaledToContinuousBall (F := ℝ) b hb.1 hb.2.2.2.2.2.1
  have spec (i) (m : i < ps.length) :
      B.contains (embed (getPt3D ps i)) ↔ x = i ∨ y = i ∨ z = i := by
    change (ContinuousBall3.containsInt B (getPt3D ps i)) ↔ _
    rw [scaledToContinuousBall_iff,← show inside b (getPt3D ps i) =
      scaledBallContainsPt b (getPt3D ps i) from rfl,← bit sm hb m, hw]
    simp only [Nat.testBit_or, Bool.or_eq_true,flag_spec,or_assoc]
  have mem (i) (m : i < ps.length) (e : x = i ∨ y = i ∨ z = i) :
      embed (getPt3D ps i) ∈ (sites ps).filter B.contains := by
    refine mem_filter.mpr ⟨mem_image.mpr ⟨_,List.mem_toFinset.mpr ?_,rfl⟩,(spec i m).mpr e⟩
    rw [get_eq m]
    exact List.getElem_mem _
  have ne (i j) (a : i < ps.length) (c : j < ps.length) (e : i ≠ j) :
      embed (getPt3D ps i) ≠ embed (getPt3D ps j) := by
    rw [get_eq a,get_eq c]
    exact fun eq => e (nd.getElem_inj_iff.mp (embed_injective eq))
  have card : 3 ≤ ((sites ps).filter B.contains).card :=
    two_lt_card_iff.mpr ⟨_,_,_,mem x (by omega) (by simp),
      mem y (by omega) (by simp),mem z (by omega) (by simp),
      ne x y (by omega) (by omega) xy,ne x z (by omega) (by omega) xz,
      ne y z (by omega) (by omega) (ne_of_lt yz)⟩
  obtain ⟨p,m,hit⟩ := H.2 B (by
    rw [card_sites nd,len,show (1:ℝ)/45 * (135:ℕ) = 3 by norm_num]
    exact_mod_cast card)
  obtain ⟨q,mq,rfl⟩ := mem_image.mp (H.1 m)
  obtain ⟨i,mi,rfl⟩ := List.mem_iff_getElem.mp (List.mem_toFinset.mp mq)
  rw [← get_eq mi] at hit m
  have u : vacant ps A i = true := by
    rcases (spec i mi).mp hit with rfl|rfl|rfl <;> assumption
  exact (mem_sdiff.mp (of_decide_eq_true u)).2 m

end EpsNets3D.Transversals.Packed

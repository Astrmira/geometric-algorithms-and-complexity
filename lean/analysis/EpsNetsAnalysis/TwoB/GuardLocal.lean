module

public import EpsNetsAnalysis.TwoB.GuardVC

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {P X V : Type} [Fintype X] {I S : Finset V} {C B : V → P → Prop} {U : V → X → Prop}
  {k r A L : ℕ} {G : V → Finset P}


open SampleBound
variable {z : P → ℝ}

@[simp] theorem group_in {Y : Type} {g : V → Y} {y : Y} {i : V} :
    i ∈ group S g y ↔ i ∈ S ∧ g i = y := by simp [group]

theorem one_group {Y : Type} [Subsingleton Y] (U : V → X → Prop) (S : Finset V) (g : V → Y) :
    population U S g ≤ Fintype.card X := by
  have h (x : X) : ((rows U S x).image g).card ≤ 1 :=
    card_le_one.mpr (fun _ _ _ _ => Subsingleton.elim _ _)
  simpa only [population,sum_const,smul_eq_mul,card_univ,mul_one] using
    (sum_le_sum (s := univ) (fun x _ => h x))

variable [Fintype V]

/-- 计数迹 B 可比实际要命中的 C 小。局部修补只需要对分离子族排除四项交替。 -/
theorem mixed (g : Growth B 25)
    (s : ∀ i ∈ I, ∀ p, B i p → C i p) (inj : Function.Injective z)
    (init : ∀ i ∈ I, (G i).card ≤ L)
    (low : ∀ S ⊆ I, Apart C G S → DS.NoFour S z B B) :
    Strategy C B I r 32 (L + vcBudget (cutoff 32 4)) := by
  intro X _ p J ji k _ b
  let W := liftRows p B
  obtain ⟨T,t⟩ := bigGuards (growth_copies g p) b (cutoff_pos 32 4)
  let F i := G i ∪ (T i).image p
  have hit (i) (j) (hj : j ∈ J) (w : Meets W j (T i)) :
      Meets C j (F i) :=
    meets_in (subset_union_right) (project_hit p (fun x => s j (ji hj) (p x)) w)
  refine ⟨F,fun i a => hit i i a (t i a).2.1,?_,?_⟩
  · intro i a
    exact (card_union_le _ _).trans
      (Nat.add_le_add (init i (ji a)) (card_image_le.trans (t i a).1))
  intro S sj sep h
  have u := low S (Subset.trans sj ji) (apart_mono sep (fun i _ => subset_union_left))
  have small := apart_small (U := W) (D := cutoff 32 4) (k := k) sep
    (fun i a j c e => hit i j (sj c) ((t i (sj a)).2.2 _ e))
  suffices m : Marked W W S (fun _ => ()) (fun _ => z ∘ p) k 32 (cutoff 32 4) 4 from
    m.impossible b.ne (by decide) h
  refine ⟨fun _ _ _ => id,?_,Nat.mul_le_mul_left _ (one_group _ _ _),
    fun i a j c n _ => small i a j c n,?_,?_⟩
  · intro i a
    exact (b.lo _ (sj a)).trans (Nat.le_mul_of_pos_left _ (by decide))
  · intro y x x' e i _
    change B i (p x) ↔ B i (p x')
    rw [inj e]
  · intro y
    apply DS.NoFour.cap
    intro i a j c n v w x q
    exact u i (group_in.mp a).1 j (group_in.mp c).1 n (p v) (p w) (p x) (p q)

def localCost (L : ℕ) := 16*32*(L + vcBudget (cutoff 32 4))

theorem mixed_cover [Fintype P] {D : ℕ} (d : 0 < D) (hk : 0 < k) (g : Growth B 25)
    (s : ∀ i ∈ I, ∀ p, B i p → C i p) (inj : Function.Injective z)
    (init : ∀ i ∈ I, (G i).card ≤ L)
    (low : ∀ S ⊆ I, Apart C G S → DS.NoFour S z B B)
    (W : Finset P) (small : W.card ≤ 2*k)
    (sub : ∀ i ∈ I, col B i ⊆ W)
    (big : ∀ i ∈ I, k ≤ D*(col B i).card) :
    ∃ T, Covers C I T ∧ T.card ≤ localCost L * D := by
  let m := (k-1)/D+1
  have md : k ≤ D*m := by
    have b := Nat.mod_lt (k-1) d
    have a := Nat.mod_add_div (k-1) D
    unfold m
    rw [mul_add,mul_one]
    omega
  have nr : Fintype.card ↥W ≤ 2*D*m := by
    rw [Fintype.card_coe,mul_assoc]
    exact small.trans (Nat.mul_le_mul_left _ md)
  let p : ↥W → P := Subtype.val
  have h (i) (a : i ∈ I) : m ≤ (col (liftRows p B) i).card := by
    have q : col B i ⊆ (col (liftRows p B) i).image p := by
      intro x hx
      exact mem_image.mpr ⟨⟨x,sub i a hx⟩,in_col.mpr (show B i x from in_col.mp hx),rfl⟩
    apply le_trans _ ((card_le_card q).trans card_image_le)
    apply Nat.succ_le_of_lt
    rw [Nat.div_lt_iff_lt_mul d,mul_comm]
    have := big i a
    omega
  obtain ⟨T,v,b⟩ := (mixed g s inj init low).cover (by decide) p (Nat.succ_pos _) nr h
  refine ⟨T,v,le_of_mul_le_mul_right ?_ (show 0 < m from Nat.succ_pos _)⟩
  apply b.trans
  exact (Nat.mul_le_mul_left _ nr).trans_eq (by unfold localCost; ring)

end
end EpsNets3D.TwoB.Upper

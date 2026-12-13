module

public import EpsNetsAnalysis.TwoB.DepthPairs
public import EpsNetsAnalysis.TwoB.EnvSample

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


variable {n : ℕ} {V : Type}

/-- 胜者在给定横标严格高于同一子族的所有其他列。 -/
def Wins (f : CubicPoly) (A : Finset CubicPoly) (x : ℝ) : Prop :=
  f ∈ A ∧ ∀ g ∈ A, g ≠ f → g.eval x < f.eval x

theorem wins_of_inter {S E : Finset V} {i : V} (a : E ∩ S = {i}) (p : ℝ × ℝ)
    (C : V → CubicPoly) (rel : ∀ j, p.2 < (C j).eval p.1 ↔ j ∈ E) :
    Wins (C i) (S.image C) p.1 := by
  have u : i ∈ E ∩ S := by rw [a]; simp
  obtain ⟨e,b⟩ := mem_inter.mp u
  refine ⟨mem_image_of_mem C b,?_⟩
  intro g hg ne
  obtain ⟨j,hj,rfl⟩ := mem_image.mp hg
  have v : j ∉ E := by
    intro h
    have t : j ∈ E ∩ S := mem_inter.mpr ⟨h,hj⟩
    rw [a,mem_singleton] at t
    exact ne (congrArg C t)
  exact (not_lt.mp (mt (rel j).mp v)).trans_lt ((rel i).mpr e)

theorem PairTable.distinct_positions (T : PairTable n) (Q : T.X → ℝ × ℝ)
    (C : T.V → CubicPoly) (rel : ∀ x i, (Q x).2 < (C i).eval (Q x).1 ↔ i ∈ T.E x) :
    Function.Injective (fun x => (Q x).1) := by
  have s (x y : T.X) (h : (Q x).1 = (Q y).1) (l : (Q y).2 ≤ (Q x).2) : T.E x = T.E y := by
    apply eq_of_subset_of_card_le _ (by rw [T.two,T.two])
    intro i hi
    have j := (rel _ _).mpr hi
    rw [h] at j
    exact (rel _ _).mp (l.trans_lt j)
  intro x y h
  rcases le_total (Q y).2 (Q x).2 with a|a
  · exact T.diff (s x y h a)
  · exact (T.diff (s y x h.symm a)).symm

/-- 不同横区间内都有一次严格换名，而且所有多项式的次数恰为三。 -/
theorem cubic_switches (n : ℕ) (hn : 10 ≤ invAck n) :
    ∃ (A : Finset CubicPoly) (W : Finset (ℝ × ℝ)),
      A.card ≤ n ∧ (∀ f ∈ A, f.c3 < 0) ∧ n*invAck n ≤ 256*W.card+16 ∧
      (∀ p ∈ W, p.1 < p.2 ∧ ∃ f g, f ≠ g ∧ Wins f A p.1 ∧ Wins g A p.2) ∧
      ∀ p ∈ W, ∀ q ∈ W, p ≠ q → p.2 ≤ q.1 ∨ q.2 ≤ p.1 := by
  obtain ⟨T⟩ := many_pairs n hn
  obtain ⟨Q,C,inj,deg,rel⟩ := T.polynomial
  let z := fun x => (Q x).1
  have zi : Function.Injective z := T.distinct_positions Q C rel
  obtain ⟨S,I,hi,hp,hd⟩ := intervals z zi T.E T.two T.diff
  let g (p : T.X × T.X) := (z p.1, z p.2)
  have gi : Function.Injective g := fun _ _ e =>
    Prod.ext (zi (Prod.mk.inj e).1) (zi (Prod.mk.inj e).2)
  refine ⟨S.image C,I.image g,card_image_le.trans ((card_le_univ _).trans T.size),?_,?_,?_,?_⟩
  · intro f hf
    obtain ⟨i,_,rfl⟩ := mem_image.mp hf
    exact deg _
  · rw [card_image_of_injective _ gi]
    linarith only [hi,T.many]
  · intro p h
    obtain ⟨b,hb,rfl⟩ := mem_image.mp h
    obtain ⟨lt,i,j,ne,e,f⟩ := hp _ hb
    exact ⟨lt,C i,C j,inj.ne ne,wins_of_inter e (Q b.1) C (rel b.1),
      wins_of_inter f (Q b.2) C (rel b.2)⟩
  · intro p a q b ne
    obtain ⟨i,hi,rfl⟩ := mem_image.mp a
    obtain ⟨j,hj,rfl⟩ := mem_image.mp b
    exact hd i hi j hj (fun h => ne (congrArg g h))

/-- 在整个有限族的最高点处相遇。 -/
def TopTie (F : V → ℝ → ℝ) (A : Finset V) (t : ℝ) : Prop :=
  ∃ f ∈ A, ∃ g ∈ A, f ≠ g ∧ F f t = F g t ∧ ∀ i ∈ A, F i t ≤ F f t

theorem top_tie {a b : ℝ} (h : a < b) (F : V → ℝ → ℝ) (c : ∀ i, Continuous (F i))
    {A : Finset V} {f g : V} (d : f ≠ g)
    (l : f ∈ A ∧ ∀ i ∈ A, i ≠ f → F i a < F f a)
    (r : g ∈ A ∧ ∀ i ∈ A, i ≠ g → F i b < F g b) :
    ∃ t ∈ Set.Ioo a b, TopTie F A t := by
  have m : g ∈ A.erase f := mem_erase.mpr ⟨d.symm,r.1⟩
  have u : (A.erase f).Nonempty := ⟨g,m⟩
  let G := fun t => (A.erase f).sup' u fun i => F i t
  have cg : Continuous G := Continuous.finset_sup'_apply u (fun i _ => c i)
  have ha : G a < F f a := (sup'_lt_iff u).mpr (by
    intro i hi
    exact l.2 i (mem_erase.mp hi).2 (mem_erase.mp hi).1)
  have hb : F f b < G b := (r.2 f l.1 d).trans_le (le_sup' (fun i => F i b) m)
  obtain ⟨t,ht,z⟩ := intermediate_value_Ioo h.le (cg.sub (c f)).continuousOn
    (show (0:ℝ) ∈ Set.Ioo (G a - F f a) (G b - F f b) from
      ⟨sub_neg.mpr ha,sub_pos.mpr hb⟩)
  have eq : G t = F f t := sub_eq_zero.mp z
  obtain ⟨i,hi,ei⟩ := exists_mem_eq_sup' u (fun i => F i t)
  refine ⟨t,ht,f,l.1,i,(mem_erase.mp hi).2,(mem_erase.mp hi).1.symm,eq.symm.trans ei,?_⟩
  intro j hj
  by_cases e : j = f
  · exact le_of_eq (congrArg (fun k => F k t) e)
  · exact (le_sup' (fun k => F k t) (mem_erase.mpr ⟨e,hj⟩)).trans_eq eq

theorem disjoint_choices {I : Type} {W : Finset I} {l r : I → ℝ} {P : ℝ → Prop}
    (ok : ∀ i ∈ W, ∃ t ∈ Set.Ioo (l i) (r i), P t)
    (dis : ∀ p ∈ W, ∀ q ∈ W, p ≠ q → r p ≤ l q ∨ r q ≤ l p) :
    ∃ Z : Finset ℝ, Z.card = W.card ∧ ∀ t ∈ Z, P t := by
  choose f hf using (fun i : ↥W => ok i.val i.property)
  have inj : Function.Injective f := by
    intro i j e
    by_contra n
    have u := (hf i).1
    have v := (hf j).1
    rw [e] at u
    rcases dis i i.property j j.property (fun x => n (Subtype.ext x)) with h|h
    · exact (u.2.trans_le h).not_ge v.1.le
    · exact (v.2.trans_le h).not_ge u.1.le
  refine ⟨univ.image f,by rw [card_image_of_injective _ inj,card_univ,Fintype.card_coe],?_⟩
  intro t ht
  obtain ⟨i,_,rfl⟩ := mem_image.mp ht
  exact (hf i).2

theorem cubic_envelope (n : ℕ) (hn : 10 ≤ invAck n) :
    ∃ (A : Finset CubicPoly) (Z : Finset ℝ), A.card ≤ n ∧ (∀ f ∈ A, f.c3 < 0) ∧
      n*invAck n ≤ 256*Z.card+16 ∧ ∀ t ∈ Z, TopTie CubicPoly.eval A t := by
  obtain ⟨A,W,na,deg,nw,sw,dis⟩ := cubic_switches n hn
  have c (i : CubicPoly) : Continuous i.eval := by
    unfold CubicPoly.eval
    fun_prop
  have h (p : ℝ × ℝ) (hp : p ∈ W) :
      ∃ t ∈ Set.Ioo p.1 p.2, TopTie CubicPoly.eval A t := by
    obtain ⟨a,f,g,d,l,r⟩ := sw p hp
    exact top_tie a _ c d l r
  obtain ⟨Z,sz,g⟩ := disjoint_choices (l := Prod.fst) (r := Prod.snd) h dis
  exact ⟨A,Z,na,deg,by rw [sz]; exact nw,g⟩


end
end EpsNets3D.TwoB

module

public import EpsNetsAnalysis.Transversals.Words.Catalogue
public import EpsNetsAnalysis.Transversals.Words.Signs
public import Mathlib.Data.Finset.Max

@[expose] public section

namespace EpsNets3D.Transversals.Words
noncomputable section
open Finset

open scoped Classical

variable {α : Type} {n : ℕ} (w : Fin n → α) (hn : n ≤ 5)

def occurrences (a : α) : Finset (Fin n) := univ.filter (fun i => w i = a)

def first (u : n ≤ 5) (a : α) : Fin 5 :=
  if h : (occurrences w a).Nonempty then ((occurrences w a).min' h).castLE u else 0

theorem occurs (i : Fin n) : (occurrences w (w i)).Nonempty :=
  ⟨i,mem_filter.mpr ⟨mem_univ _,rfl⟩⟩

include hn in
theorem index (i : Fin n) :
    (first w hn (w i)).val ≤ i.val ∧
    ∃ j : Fin n, (first w hn (w i)).val = j.val ∧ w j = w i := by
  rw [first,dite_eq_left (occurs w i)]
  have g : i ∈ occurrences w (w i) := mem_filter.mpr ⟨mem_univ _,rfl⟩
  exact ⟨min'_le _ _ g,_,rfl,(mem_filter.mp (min'_mem _ (occurs w i))).2⟩

include hn in
theorem index_inj (i j : Fin n) :
    first w hn (w i) = first w hn (w j) ↔ w i = w j := by
  refine ⟨fun e => ?_,congrArg (first w hn)⟩
  obtain ⟨k,r,a⟩ := (index w hn i).2
  obtain ⟨l,s,b⟩ := (index w hn j).2
  have h : k = l := Fin.ext (r.symm.trans ((congrArg Fin.val e).trans s))
  exact a.symm.trans ((congrArg w h).trans b)

def labels (u : n ≤ 5) (i : Fin 5) :=
  if h : i.val < n then first w u (w ⟨i.val,h⟩) else 0

include hn in
theorem canonical (h : 0 < n) (adj : separated w) (ord : third w) :
    listed n (labels w hn) := by
  apply covers hn
  · intro i
    unfold labels
    split
    · exact (index w hn _).1
    exact Fin.zero_le _
  refine ⟨h,?_,?_,?_,?_⟩
  · intro i
    by_cases hi : i.val < n
    · rw [show labels w hn i = first w hn (w ⟨i.val,hi⟩) from dite_eq_left hi]
      obtain ⟨j,t,u⟩ := (index w hn ⟨i.val,hi⟩).2
      have b : (first w hn (w ⟨i.val,hi⟩)).val < n := t.symm ▸ j.isLt
      rw [labels,dite_eq_left b]
      exact congrArg (first w hn) ((congrArg w (show (⟨_,b⟩ : Fin n) = j from Fin.ext t)).trans u)
    rw [show labels w hn i = 0 from dite_eq_right hi,labels,dite_eq_left (show (0:Fin 5).val < n from h)]
    exact Fin.ext (Nat.eq_zero_of_le_zero (index w hn ⟨0,h⟩).1)
  · intro i hi
    exact dite_eq_right (not_lt.mpr hi)
  · intro i j e hj
    have hi : i.val < n := by omega
    rw [labels,labels,dite_eq_left hi,dite_eq_left hj,ne_eq,index_inj]
    exact adj _ _ e
  · intro e
    subst n
    simp only [labels,Fin.isLt,dite_eq_left,index_inj]
    intro x y z
    exact ord 0 1 2 3 4 (by decide) (by decide) (by decide) (by decide)
      (adj 0 1 rfl) x y ((index_inj w hn 1 3).mp z)

/-- 长度至多五的三阶词可以把所有切换位置固定为连续整数。 -/
theorem short (u : n ≤ 5) (adj : separated w) (ord : third w) :
    ∃ P : α → Cubic ℤ, (∀ a, bounded (P a)) ∧ exact_word w P := by
  by_cases h : 0 < n
  · obtain ⟨t,size,code⟩ := canonical w u h adj ord
    obtain ⟨bound,strict⟩ := validity t
    refine ⟨fun a => (samples t).table (first w u a), fun a => bound _, ?_⟩
    have corr (i : Fin n) : (samples t).word (i.castLE u) = first w u (w i) :=
      (code _).trans (dite_eq_left i.isLt)
    intro i j e x win
    have gt : 1 < n := by
      by_contra! bad
      exact e (congrArg w (Fin.ext (by omega)))
    have v := strict (i.castLE u) (j.castLE u)
    rw [size,corr,corr] at v
    exact compare _ _ (v i.isLt j.isLt (mt (index_inj w u i j).mp e)) gt win
  refine ⟨fun _ => ⟨0,0,0,0⟩,fun _ => (by decide : bounded ⟨0,0,0,0⟩),?_⟩
  intro i
  exact (h (lt_of_le_of_lt (Nat.zero_le _) i.isLt)).elim

end
end EpsNets3D.Transversals.Words

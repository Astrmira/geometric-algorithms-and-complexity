module

public import EpsNetsAnalysis.Transversals.Proof17.Pivot

@[expose] public section
namespace EpsNets3D.Transversals.Records.Gale
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Stair
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {o : Space 3}
  {S T U Q : Finset A} {x y z : A} {w u : A → ℝ}

theorem exchanged (p : Apart v o) (b : Mix v o Q w) (n : Q.card = 4)
    (zq : z ∉ Q) (r : Rep v (v z) u) (out : ∀ i ∉ Q, u i = 0) :
    ∃ T, Base v o T ∧ T ≠ Q ∧ T ⊆ insert z Q := by
  obtain ⟨t,l,a,i,m,h⟩ := stops b r out
  let T := positive (line w u z t)
  have j := shift_mix b zq r out l a
  have q : T ⊆ insert z Q := by
    intro x k
    have f := (j.in_pos x).mp k
    rw [slide b zq out] at f
    by_cases xz : x = z
    · simp [xz]
    rw [ite_eq_right xz] at f
    refine mem_insert_of_mem (Classical.byContradiction (fun y => ?_))
    rw [out x y,b.off y] at f;simp at f
  have iz : i ≠ z := fun e => zq (e ▸ m)
  have y : i ∉ T := by rw [j.in_pos,slide b zq out,ite_eq_right iz,h];exact lt_irrefl _
  have d : T ⊂ insert z Q := ⟨q,fun a => y (a (mem_insert_of_mem m))⟩
  have v' := card_lt_card d
  rw [card_insert_of_notMem zq,n] at v'
  exact ⟨T,⟨le_antisymm (Nat.le_of_lt_succ v') (j.lower p),_,j⟩,fun t => y (t ▸ m),q⟩

omit [Fintype A] in
theorem inserted (n : Q.card = 4) (m : T.card = 4) (q : T ≠ Q)
    (e : T ⊆ insert z Q) : z ∈ T := by
  by_contra r
  apply q
  refine eq_of_subset_of_card_le ?_ (by omega)
  intro x h
  exact (mem_insert.mp (e h)).resolve_left (fun b => r (b ▸ h))

theorem on_line (g : General v univ) (b : Mix v o Q w) (n : Q.card = 4)
    (zq : z ∉ Q) (r : Rep v (v z) u) (out : ∀ i ∉ Q, u i = 0)
    {w' : A → ℝ} (b' : Mix v o T w') (m : T.card = 4) (q : T ≠ Q)
    (e : T ⊆ insert z Q) :
    ∃ t : ℝ, 0 < t ∧ w' = line w u z t ∧
      (∀ i ∈ Q, 0 ≤ w i-t*u i) ∧ ∃ i ∈ Q, w i-t*u i = 0 := by
  have k : w' = line w u z (w' z) := by
    refine agree_on g n b'.rep (line_rep b.rep r _) ?_
    intro i a
    rw [slide b zq out]
    by_cases xz : i = z
    · simp [xz]
    have l : i ∉ T := fun h => a ((mem_insert.mp (e h)).resolve_left xz)
    rw [ite_eq_right xz,b.off a,b'.off l,out i a];ring
  have h (i) (t : i ∈ Q) : w' i = w i - w' z * u i :=
    (congrFun k i).trans ((slide b zq out _ _).trans
      (ite_eq_right (fun p : i = z => zq (p ▸ t))))
  refine ⟨_,(b'.in_pos _).mp (inserted n m q e),k,fun i t => ?_,?_⟩
  · rw [← h i t];exact b'.nn i
  obtain ⟨i,j⟩ := sdiff_nonempty.mpr
    (show ¬Q ⊆ T from fun l => q (eq_of_subset_of_card_le l (by omega)).symm)
  obtain ⟨t,o⟩ := mem_sdiff.mp j
  exact ⟨i,t,(h i t).symm.trans (b'.off o)⟩

theorem exchange (g : General v univ) (p : Apart v o) (q : Base v o Q) (zq : z ∉ Q) :
    ∃! T : Finset A, Base v o T ∧ T ≠ Q ∧ T ⊆ insert z Q := by
  obtain ⟨n,w,b⟩ := q
  obtain ⟨u,r,out⟩ := bary g n (v z)
  obtain ⟨T,t,d,s⟩ := exchanged p b n zq r out
  refine ⟨T,⟨t,d,s⟩,?_⟩
  rintro U ⟨⟨l,f,h⟩,k,e⟩
  obtain ⟨m,w',b'⟩ := t
  obtain ⟨a,ap,ae,an,az⟩ := on_line g b n zq r out b' m d s
  obtain ⟨c,cp,ce,cn,cz⟩ := on_line g b n zq r out h l k e
  have w0 := fun i t => (b.in_pos i).mp t
  have y := le_antisymm (stop_max ap az w0 cn) (stop_max cp cz w0 an)
  rw [← h.pos,← b'.pos,ae,ce,y]

end
end EpsNets3D.Transversals.Records.Gale

module

public import EpsNetsAnalysis.Transversals.Remaining.Rim

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d h : ℕ} {I : Type} {X : I → Point d} {f : I → Cube d h}
  {S : Finset I} {j : Level h}

def stamp (j : Level h) (u : Face d) (w : Cube d h) (b : Fin (2^j.val)) :
    Face d × Fin (4*d+1) × Cube d j.val :=
  (u,⟨(w u.1).val%(4*d+1),Nat.mod_lt _ (by omega)⟩,
    fun i => if i = u.1 then b else residue j w i)

theorem oriented_gap (fit : ∀ i, Inside (f i) (X i)) (seed : Seed f S)
    {w w' : Cube d h} {u : Face d} (a : exposed X f S j w u) (b : exposed X f S j w' u)
    (e : parent j w = parent j w') (trans : ∀ k, k ≠ u.1 → w k = w' k)
    (far : (w u.1).val+4*d+1 ≤ (w' u.1).val) : False := by
  cases v : u.2
  · exact forbidden_step fit seed b a e.symm (fun k l => (trans k l).symm) (by simpa [v])
  · exact forbidden_step fit seed a b e trans (by simpa [v])

theorem recover_stamp (fit : ∀ i, Inside (f i) (X i)) (seed : Seed f S)
    {w w' : Cube d h} {u v : Face d} {b b' : Fin (2^j.val)}
    (a : j.val = 0 ∨ exposed X f S j w u) (t : j.val = 0 ∨ exposed X f S j w' v)
    (e : parent j w = parent j w') (m : stamp j u w b = stamp j v w' b') :
    w = w' ∧ b = b' := by
  have uv : u = v := congrArg Prod.fst m
  subst v
  have z := congrArg (fun x : Face d × Fin (4*d+1) × Cube d j.val => x.2.2) m
  have same (i) (l : i ≠ u.1) : w i = w' i :=
    recover_cell e (by simpa [stamp,l] using congrFun z i)
  refine ⟨?_,by simpa [stamp] using congrFun z u.1⟩
  by_cases jj : j.val = 0
  · funext i
    apply Fin.ext
    have q : (w i).val/2^j.val = (w' i).val/2^j.val := congrArg Fin.val (congrFun e i)
    simpa [jj] using q
  have h := a.resolve_left jj
  have l := t.resolve_left jj
  have r : (w u.1).val%(4*d+1) = (w' u.1).val%(4*d+1) :=
    congrArg (fun x : Face d × Fin (4*d+1) × Cube d j.val => x.2.1.val) m
  funext i
  by_cases p : i = u.1
  · subst i
    rcases lt_trichotomy (w u.1).val (w' u.1).val with x|x|x
    · exact (oriented_gap fit seed h l e same (by rw [Nat.add_assoc]; exact gap_mod r x)).elim
    · exact Fin.ext x
    · exact (oriented_gap fit seed l h e.symm (fun k n => (same k n).symm)
        (by rw [Nat.add_assoc]; exact gap_mod r.symm x)).elim
  · exact same _ p

def columnConstant (d : ℕ) : ℝ := d*2*(4*d+1:ℝ)

theorem thin_rim (D : 1 ≤ d) (fit : ∀ i, Inside (f i) (X i)) (seed : Seed f S) :
    Thin (rim X f S) (columnConstant d) := by
  rintro ⟨j,q⟩
  let Z := rim X f S ⟨j,q⟩
  have pick (w : Z) : ∃ u : Face d, j.val = 0 ∨ exposed X f S j w.val u := by
    rcases (mem_filter.mp w.property).2.2 with t|⟨u,t⟩
    · exact ⟨(⟨0,D⟩,false),Or.inl t⟩
    · exact ⟨u,Or.inr t⟩
  choose u use using pick
  let code := fun z : Z × Fin (2^j.val) => stamp j (u z.1) z.1.val z.2
  have inj : Function.Injective code := by
    rintro ⟨w,b⟩ ⟨v,a⟩ m
    have e : parent j w.val = parent j v.val :=
      (mem_filter.mp w.property).2.1.trans (mem_filter.mp v.property).2.1.symm
    obtain ⟨t,l⟩ := recover_stamp fit seed (use w) (use v) e m
    exact Prod.ext (Subtype.ext t) l
  have est := Fintype.card_le_of_injective code inj
  simp only [Fintype.card_prod,Fintype.card_coe,Fintype.card_fin,Face,Fintype.card_bool,count_cells] at est
  change (Z.card:ℝ)*2^j.val ≤ _
  unfold columnConstant
  rw [mul_assoc ((d:ℝ)*2)]
  exact_mod_cast est

end
end EpsNets3D.Transversals.GridEntropy

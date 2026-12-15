module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenTurn

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}

def links (v : I → Space 4) (S : Finset I) : Finset I :=
  univ.filter (fun y => y ∉ S ∧ Face v (insert y S))

@[simp] theorem mem_links : y ∈ links v S ↔ y ∉ S ∧ Face v (insert y S) := by
  simp [links]

-- 指定一个不想引入的点。用截平面转动产生另一扩张。
theorem Face.another (e : Face v S) (g : Hull v) (n : S.card ≤ 3) (hx : x ∉ S) :
    ∃ y ∈ links v S, y ≠ x := by
  obtain ⟨a,ha⟩ := e
  have k : (insert x S).card ≤ 4 := by rw [card_insert_of_notMem hx]; omega
  obtain ⟨z,hz⟩ := g.outside (show (insert x S).card < 11 by omega)
  obtain ⟨b,hb⟩ := g.interp (show (insert z (insert x S)).card ≤ 5 by
    rw [card_insert_of_notMem hz];omega) (fun i => if i = z then 1 else if i = x then -1 else 0)
  have zx := (not_or.mp (mt mem_insert.mpr hz)).1
  have hs (i) (h : i ∈ S) : val v b i = 0 := by
    have iz : i ≠ z := by rintro rfl; exact hz (mem_insert_of_mem h)
    have ix : i ≠ x := by rintro rfl; exact hx h
    simpa [iz,ix] using hb i (mem_insert_of_mem (mem_insert_of_mem h))
  have bx : val v b x = -1 := by simpa [Ne.symm zx] using hb x (by simp)
  have bz : val v b z = 1 := by simpa using hb z (by simp)
  obtain ⟨t,tp,h,y,yp,hy⟩ := tilt ha (fun i s => (hs i s).le) ⟨z,by rw [bz];norm_num⟩
  have ne : a+t • b ≠ 0 := by
    intro eq
    have w := val_add v a (t • b) x
    rw [eq,val_zero,val_smul,bx] at w
    linarith [ha.2 x hx]
  have ny : y ∉ S := fun h => yp.ne (hs y h).symm
  refine ⟨y,mem_links.mpr ⟨ny,Face.sub ⟨_,flat h⟩ g ?_ ?_⟩,?_⟩
  · exact (g.small ne fun _ u => mem_zeroSet.mp u).trans (by decide)
  · intro i hi
    rw [mem_zeroSet]
    rcases mem_insert.mp hi with rfl|hh
    · exact hy
    rw [val_add,val_smul,ha.1 _ hh,hs _ hh,mul_zero,add_zero]
  · rintro rfl
    linarith

theorem Face.more (e : Face v S) (g : Hull v) (n : S.card ≤ 3) :
    (links v S).Nonempty := by
  obtain ⟨_,h⟩ := g.outside (show S.card < 11 by omega)
  obtain ⟨z,hz,_⟩ := e.another g n h
  exact ⟨z,hz⟩

theorem Face.two (e : Face v S) (g : Hull v) (n : S.card ≤ 3) :
    ∃ x ∈ links v S, ∃ y ∈ links v S, y ≠ x := by
  obtain ⟨i,h⟩ := e.more g n
  exact ⟨i,h,e.another g n (mem_links.mp h).1⟩

theorem Hull.ridge (g : Hull v) (n : S.card = 3)
    (hx : x ∈ links v S) (hy : y ∈ links v S) (hz : z ∈ links v S)
    (xy : x ≠ y) (xz : x ≠ z) (yz : y ≠ z) : False := by
  obtain ⟨sx,p,hp⟩ := mem_links.mp hx
  obtain ⟨sy,q,hq⟩ := mem_links.mp hy
  obtain ⟨sz,r,hr⟩ := mem_links.mp hz
  have px := hp.1 x (mem_insert_self _ _)
  have qy := hq.1 y (mem_insert_self _ _)
  have rz := hr.1 z (mem_insert_self _ _)
  have py := hp.2 y (by simp [Ne.symm xy,sy])
  have qx := hq.2 x (by simp [xy,sx])
  have rx := hr.2 x (by simp [xz,sx])
  have ry := hr.2 y (by simp [yz,sy])
  let c := val v r x / val v q x
  let d := val v r y / val v p y
  have cp : 0 < c := div_pos_of_neg_of_neg rx qx
  have dp : 0 < d := div_pos_of_neg_of_neg ry py
  have eq : r = c • q + d • p := by
    refine g.unique (S:=insert x (insert y S)) ?_ ?_
    · rw [card_insert_of_notMem (by simp [xy,sx]),card_insert_of_notMem sy,n]
    intro i hi
    rw [val_add,val_smul,val_smul]
    rcases mem_insert.mp hi with rfl|hh
    · rw [px,mul_zero,add_zero];exact (div_mul_cancel₀ _ qx.ne).symm
    rcases mem_insert.mp hh with rfl|hu
    · rw [qy,mul_zero,zero_add];exact (div_mul_cancel₀ _ py.ne).symm
    rw [hp.1 _ (mem_insert_of_mem hu),hq.1 _ (mem_insert_of_mem hu),
      hr.1 _ (mem_insert_of_mem hu),mul_zero,mul_zero,add_zero]
  rw [eq,val_add,val_smul,val_smul] at rz
  exact (add_neg (mul_neg_of_pos_of_neg cp (hq.2 z (by simp [Ne.symm yz,sz])))
    (mul_neg_of_pos_of_neg dp (hp.2 z (by simp [Ne.symm xz,sz])))).ne rz

end
end EpsNets3D.Transversals.Eleven
